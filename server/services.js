export function memoryServices(users, sessions, orders) {
  const links = new Map(),
    requests = [];
  return {
    async issue(id, purpose, digest) {
      links.set(id + purpose, {
        id,
        purpose,
        digest,
        expires: Date.now() + 1800000,
      });
    },
    async consume(purpose, digest, password) {
      const link = [...links.values()].find(
        (l) =>
          l.purpose === purpose &&
          l.digest === digest &&
          l.expires > Date.now(),
      );
      if (!link) return false;
      links.delete(link.id + purpose);
      const user = users.find((u) => u.id === link.id);
      if (password) {
        user.password_hash = password;
        for (const [key, s] of sessions)
          if (s.userId === user.id) sessions.delete(key);
      } else user.verified = true;
      return true;
    },
    async request(userId, level, topic) {
      if (
        requests.some(
          (r) =>
            r.userId === userId &&
            r.level === level &&
            r.topic === topic &&
            r.status !== 'Closed',
        )
      )
        return false;
      requests.unshift({
        id: requests.length + 1,
        userId,
        level,
        topic,
        status: 'New',
        createdAt: new Date(),
      });
      return true;
    },
    async requests(id) {
      return requests
        .filter((r) => !id || r.userId === id)
        .map((r) => ({
          ...r,
          ...(!id && { email: users.find((u) => u.id === r.userId).email }),
        }));
    },
    async allOrders() {
      return orders
        .slice()
        .reverse()
        .map((o) => ({
          ...o,
          email: users.find((u) => u.id === o.userId).email,
        }));
    },
    async update(id, status) {
      const row = (status ? requests : orders).find((r) => r.id === id);
      if (!row) return false;
      if (status) row.status = status;
      else row.reviewed = true;
      return true;
    },
  };
}
export function databaseServices(db) {
  return {
    async issue(id, purpose, digest) {
      await db.query(
        "INSERT INTO account_links VALUES ($1,$2,$3,now()+interval '30 minutes') ON CONFLICT(user_id,purpose) DO UPDATE SET digest=excluded.digest,expires_at=excluded.expires_at",
        [id, purpose, digest],
      );
    },
    async consume(purpose, digest, password) {
      const claim =
        'WITH claimed AS (DELETE FROM account_links WHERE digest=$1 AND purpose=$2 AND expires_at>now() RETURNING user_id)';
      const result = password
        ? await db.query(
            claim +
              ', changed AS (UPDATE users SET password_hash=$3 FROM claimed WHERE users.id=claimed.user_id RETURNING users.id), revoked AS (DELETE FROM sessions USING changed WHERE sessions.user_id=changed.id) SELECT id FROM changed',
            [digest, purpose, password],
          )
        : await db.query(
            claim +
              ' UPDATE users SET verified=true FROM claimed WHERE users.id=claimed.user_id RETURNING id',
            [digest, purpose],
          );
      return result.rows.length === 1;
    },
    async request(id, level, topic) {
      return (
        (
          await db.query(
            'INSERT INTO admission_requests(user_id,level,topic) VALUES ($1,$2,$3) ON CONFLICT DO NOTHING RETURNING id',
            [id, level, topic],
          )
        ).rows.length > 0
      );
    },
    async requests(id) {
      return (
        await db.query(
          'SELECT r.id,r.topic,r.level,r.status,r.created_at AS "createdAt"' +
            (id ? '' : ',u.email') +
            ' FROM admission_requests r JOIN users u ON r.user_id=u.id ' +
            (id ? 'WHERE user_id=$1 ' : '') +
            'ORDER BY r.id DESC',
          id ? [id] : [],
        )
      ).rows;
    },
    async allOrders() {
      return (
        await db.query(
          `SELECT o.id,u.email,o.created_at AS "createdAt",o.status,o.payment_mode AS mode,o.total_paise AS "totalPaise",o.reviewed,json_agg(json_build_object('title',i.title)) AS items FROM orders o JOIN users u ON u.id=o.user_id JOIN order_items i ON i.order_id=o.id GROUP BY o.id,u.email ORDER BY o.id DESC`,
        )
      ).rows;
    },
    async update(id, status) {
      const result = status
        ? await db.query(
            'UPDATE admission_requests SET status=$2 WHERE id=$1 RETURNING id',
            [id, status],
          )
        : await db.query(
            'UPDATE orders SET reviewed=true WHERE id=$1 RETURNING id',
            [id],
          );
      return result.rows.length === 1;
    },
  };
}

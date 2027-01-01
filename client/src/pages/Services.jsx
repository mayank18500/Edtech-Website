import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../api.js';
import { Button } from '../components/StoreUI.jsx';
import { price } from '../../../shared/catalog.js';

const send = (path, body, method = 'POST') =>
  api(path, { method, body: JSON.stringify(body) });
export function Access({ verify = false }) {
  const { hash } = useLocation();
  return <AccessForm key={hash} hash={verify ? '' : hash} verify={verify} />;
}
function AccessForm({ hash, verify }) {
  const params = new URLSearchParams(hash.slice(1));
  const purpose = params.has('reset') ? 'reset' : 'verify';
  const token = params.get(purpose);
  const [result, setResult] = useState(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    try {
      setResult(
        await send(
          '/auth/' + (token ? 'confirm' : verify ? 'verify' : 'recover'),
          { ...fields, purpose, token },
        ),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  const action = token
    ? purpose === 'reset'
      ? 'Set new password'
      : 'Confirm email'
    : verify
      ? 'Send verification link'
      : 'Request reset link';
  const content = (
    <form className="service" onSubmit={submit}>
      {!verify && <h1>{action}</h1>}
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {result ? (
        <div role="status">
          {token ? (
            <>
              <p>
                {purpose === 'reset'
                  ? 'Password updated. Sign in again.'
                  : 'Email confirmed.'}
              </p>
              <a
                className="small-link"
                href={purpose === 'reset' ? '/sign-in' : '/account'}
              >
                Continue
              </a>
            </>
          ) : result.demoLink ? (
            <>
              <p>Local preview only. No email sent.</p>
              <Link className="small-link" to={result.demoLink}>
                Open demo link
              </Link>
            </>
          ) : (
            <p>
              {result.preview
                ? 'Local preview only. No email sent.'
                : verify
                  ? 'Check your inbox.'
                  : 'If the account exists, check your inbox.'}{' '}
              Links expire in 30 minutes.
            </p>
          )}
        </div>
      ) : (
        <>
          {!verify && !token && (
            <label>
              Email address
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                maxLength={254}
              />
            </label>
          )}
          {token && purpose === 'reset' && (
            <label>
              New password
              <input
                type="password"
                required
                name="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={128}
              />
            </label>
          )}
          <Button type="submit" disabled={busy}>
            {busy ? 'Please wait…' : action}
          </Button>
        </>
      )}
      {!verify && (
        <Link className="small-link" to="/sign-in">
          Back to sign in
        </Link>
      )}
    </form>
  );
  return verify ? (
    content
  ) : (
    <main className="section container service-wrap">
      <div className="panel">{content}</div>
    </main>
  );
}

export function Admissions({ user, demo }) {
  const [message, setMessage] = useState(''),
    [busy, setBusy] = useState(false),
    [revision, setRevision] = useState(0);
  async function submit(e) {
    e.preventDefault();
    const { level, topic } = Object.fromEntries(new FormData(e.currentTarget));
    setBusy(true);
    setMessage('');
    try {
      await send('/admissions', { level: Number(level), topic });
      setMessage('Request saved. Follow its status below.');
      setRevision((n) => n + 1);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="section container service-wrap">
      <div className="panel service">
        <div className="eyebrow">INDEPENDENT GUIDANCE</div>
        <h1>Admission help</h1>
        <p>
          Choose a topic for guidance by email. We’re independent of NIOS. We
          don’t accept applications, documents or admission fees.
        </p>
        {demo && (
          <p className="notice">
            Demo only. Use sample details. Nobody will contact you.
          </p>
        )}
        {!user ? (
          <Button to="/sign-in?next=/admission">Sign in for help</Button>
        ) : (
          <>
            {!demo && !user.verified ? (
              <Link className="small-link" to="/account">
                Verify your email in My account first
              </Link>
            ) : (
              <form className="service" onSubmit={submit}>
                <label>
                  Class
                  <select aria-label="Class" name="level">
                    <option>10</option>
                    <option>12</option>
                  </select>
                </label>
                <label>
                  Guidance topic
                  <select name="topic">
                    <option>Subject choices</option>
                    <option>Application steps</option>
                    <option>Document checklist</option>
                  </select>
                </label>
                <p>Contact email · {user.email}</p>
                <Button type="submit" disabled={busy}>
                  {busy ? 'Saving…' : 'Request guidance'}
                </Button>
                <p role="status">{message}</p>
              </form>
            )}
            <h2>My requests</h2>
            <Queue key={revision} />
          </>
        )}
      </div>
    </main>
  );
}
export function Queue({ admin = false, orders = false }) {
  const path = (admin ? '/admin' : '') + (orders ? '/orders' : '/admissions');
  const [rows, setRows] = useState(null),
    [error, setError] = useState(''),
    [busy, setBusy] = useState(false);
  async function load() {
    setBusy(true);
    setError('');
    try {
      setRows((await api(path)).rows);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    load();
  }, [path]);
  async function update(id, status) {
    setBusy(true);
    setError('');
    try {
      await send(
        path + '/' + id,
        orders ? { reviewed: true } : { status },
        'PATCH',
      );
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="service">
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {busy && <p role="status">Updating…</p>}
      {rows?.length === 0 && <p>No {orders ? 'orders' : 'requests'} yet.</p>}
      {rows?.map((row) => (
        <article key={row.id} className="queue-row">
          <div>
            <strong>
              #{row.id} ·{' '}
              {orders
                ? price(Number(row.totalPaise)) + ' · ' + (row.mode || 'demo')
                : 'Class ' + row.level + ' · ' + row.topic}
            </strong>
            <p>
              {new Date(row.createdAt).toLocaleDateString('en-IN')} ·{' '}
              {row.status.replaceAll('_', ' ')} {row.reviewed && ' · Reviewed'}
            </p>
            {row.email && <p>{row.email}</p>}
            {orders && <p>{row.items.map((i) => i.title).join(', ')}</p>}
          </div>
          {admin &&
            (orders
              ? !row.reviewed && (
                  <Button disabled={busy} onClick={() => update(row.id)}>
                    Mark reviewed
                  </Button>
                )
              : row.status !== 'Closed' && (
                  <div className="hero-actions">
                    {row.status === 'New' && (
                      <Button
                        disabled={busy}
                        onClick={() => update(row.id, 'Contacted')}
                      >
                        Mark contacted
                      </Button>
                    )}
                    <Button
                      variant="secondary"
                      disabled={busy}
                      onClick={() => update(row.id, 'Closed')}
                    >
                      Close request
                    </Button>
                  </div>
                ))}
        </article>
      ))}
      <button
        type="button"
        disabled={busy}
        className="text-button"
        onClick={load}
      >
        Refresh {orders ? 'orders' : 'requests'}
      </button>
    </div>
  );
}

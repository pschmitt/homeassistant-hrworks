# Changelog

## Unreleased

- The login no longer reports success while the portal's waiting page is still
  redirecting to the second factor. Playwright's placeholder title for a pending
  navigation ("Loading ...") was taken for a portal page, so the next read failed.

## 9.3.0

- New services `hrworks.get_team_absences` (the team or an organizational unit's
  calendar for a week) and `hrworks.get_company_absences` (several organizational
  units in one browser run). They recover an expired login on their own.
- `get_company_absences` returns each absence's `tooltip` (the portal's hover text), as
  `get_team_absences` does: a public holiday's name ("1st Day of Christmas") is there.
- The last HR WORKS snapshot is restored after a Home Assistant restart.
- Setup and options: rbw and Browser Daemon are picked with Home Assistant's
  integration picker, the rbw item by name in a second step; a dropdown chooses rbw
  or manual credentials and shows only the fields it needs. The connection form
  selects a Browser Daemon integration (no URL or cluster secret needed); an
  override still allows a direct connection.
- The browser-daemon profile gets the HR WORKS logo as its picture and the `ha`
  label when it has none.
- browser-daemon outages no longer raise a repair or need a reload: a lost tab retries
  with the profile's cookies and a rejected login retries later. The session restart
  stops the configured profile's browser on any node.
- When browser-daemon refuses to place a profile it lists on several nodes (409,
  "resolve duplicate copies"), operations run in the profile's running browser on
  its node instead of failing as `browser_unavailable` on every refresh. Other
  placement refusals still never run elsewhere.
- A named profile that browser-daemon lists on two nodes (a replication split) now
  resolves to the copy whose browser runs. Taking the idle copy started a second
  browser, which the daemon refused as `browser_unavailable`, until a reload
  happened to list the other copy first; stopping a stuck browser missed it too.
- A refresh that still finds the browser unavailable now reloads the integration
  itself, as the `worker_unavailable` repair does, at most once every 5 minutes and
  never while an MFA code is awaited. Between retries, a request browser-daemon
  refuses also makes the client forget its cached node, session and tab.
- The CLI's rbw provider also reads the company ID from a custom field named
  `company`; `Company ID` still wins.
- Refresh cleanup no longer stops a named browser profile that other clients may be using.
- Start named profiles as persistent browser sessions so the daemon keeps the login tab between reads.
- Reads that fail together after an expired login now log in once: one login at
  a time, reused by every read that failed before it, and no other operation runs
  in the portal tab between the login and its MFA step. Concurrent calendar reads
  used to log in over each other and expire the pending MFA (`session_expired`).
- The calendar services no longer log in again per call once the automatic
  recovery has given up; they ask for the repair instead.
- The development shell provides Home Assistant, so `tests/ha` runs in it.
- The login follows the portal's waiting page ("Gleich geht's weiter") after the
  password to the second factor it then asks for. It used to take the waiting page
  for a finished login, so the next read hit the second factor and failed with
  `session_expired` or `unsupported_mfa`. The login may take up to 150 seconds.
- The second-factor selection waits for its page to load and clicks Authenticator
  again (three tries) when a click lands before the page reacts; a lost click used
  to end the login with `login_timeout`.
- The Authenticator option is chosen with a click from the page itself (and then a
  forced one) when the pointer click does not reach it; the portal's option did
  not react to the pointer click at all.
- The login no longer takes a portal page that is still loading (empty title) for
  the finished login.
- The Authenticator option is found by its exact label, a known label or the
  clickable entry naming it; the strict label pattern alone did not find it on the
  live portal (`unsupported_mfa`).

## 9.2.0

- Days off without a working-times row read as days without target instead of
  stopping the Work days history at a free weekday; weeks over New Year are found.
- Rejected logins report `invalid_auth`, unanswered logins report `login_timeout`
  (retried), and unsupported second factors report `unsupported_mfa`.
- `times record --raw` enters times through HR WORKS' AI assistance. The browser
  session ends after each refresh.

## 9.1.0

- The `hrworks` CLI returns on browser-daemon, without the old `worker` command
  or transport options; `programs.hrworks` remains available.

## 9.0.0

- The SSH worker and `programs.hrworksWorker` are removed. Browser-daemon is the
  only backend (config entry version 2).

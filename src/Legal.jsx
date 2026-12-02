import React from "react";

/* ============================================================
   VARDA GROUP — LEGAL PAGES FOR TEAM OF RIVALS
   /rivals/privacy  and  /rivals/terms
   Linked from the Google OAuth consent screen for the app at
   https://permadeathmedia.com/rivals/
   ============================================================ */

// Facts only the owner can supply. Edit here; both pages read from this.
const FACTS = {
  operator: "Varda Group LLC, doing business as Permadeath Media", // legal name as it should appear
  short: "Varda Group",             // used in the footer and page titles
  contact: "press@permadeathmedia.com",   // where privacy and deletion requests go
  state: "Utah",                 // governing law
  effective: "December 2, 2026",              // effective date shown at the top
};

const APP = "Team of Rivals";
const APP_URL = "https://permadeathmedia.com/rivals/";
const GOOGLE_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";

const Mail = () => <a href={`mailto:${FACTS.contact}`}>{FACTS.contact}</a>;

function Privacy() {
  const { operator } = FACTS;
  return (
    <>
      <h1>{APP} Privacy Policy</h1>
      <p className="meta">Effective {FACTS.effective}</p>

      <p>
        {APP} is a web app at <a href={APP_URL}>{APP_URL}</a> that turns a news article or opinion piece into a
        map of the debate around it. It is run by {operator} ("we", "us"). This policy explains, in plain
        language, what information the app collects, how it is used, who it is shared with, and the choices
        you have.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <b>Your Google account basics.</b> When you sign in with Google, we receive your email address and,
          if your Google profile provides them, your name and profile picture. We do not request access to your
          Gmail, contacts, Drive, calendar, or any other Google data.
        </li>
        <li>
          <b>What you give the app.</b> The article text you paste, the article link you enter, or the idea
          you type in. The app does not ask for your personal views or reactions.
        </li>
        <li>
          <b>The maps the app makes for you,</b> along with technical details about each one: when it was
          made, which AI model made it, and how much processing it used (so we can track costs and enforce
          monthly limits).
        </li>
        <li>
          <b>The invite list.</b> The app is invite-only. If you were invited, your email address is on the
          list, along with your monthly map allowance and who added you.
        </li>
        <li>
          <b>Standard server logs.</b> Our hosting provider records basic request information, such as IP
          address, browser type, and the time of a request, to keep the service running and secure.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To sign you in and check that you are on the invite list.</li>
        <li>To build your debate maps, save them, and show them back to you.</li>
        <li>To count your maps against your monthly limit and to track what the service costs to run.</li>
        <li>To fix problems, improve the quality of the maps, and prevent abuse.</li>
      </ul>
      <p>
        We do not sell your information, we do not show ads, and we do not use your information to train AI
        models.
      </p>

      <h2>Who can see your maps</h2>
      <p>
        Your maps are private. Other people using the app cannot see them. The app's administrator (the
        person who runs {APP} for {operator}) can see all maps in order to support users, check quality, and
        prevent abuse.
      </p>

      <h2>Published maps</h2>
      <p>
        The administrator can publish maps they made themselves. A published map is public: anyone with its
        link can open it without signing in, and its link preview can appear in messages and on social sites
        where it is shared. Published pages are marked so search engines are asked not to list them, but we
        can't guarantee that a public page will never be copied or indexed.
      </p>
      <p>
        A published page shows only the map itself (the claim, the perspectives, the sources it cites and
        how it was made) and a dated log of corrections. It never shows the article text that was pasted,
        the email of the person who made it, or what it cost to make. Maps made by people who were invited
        to use {APP} are never published. A published map can be taken down at any time; if you believe one
        is wrong or should come down, email <Mail />.
      </p>

      <h2>Services that process your information</h2>
      <p>We rely on a small number of service providers, each of which handles data only to provide its service to us:</p>
      <ul>
        <li>
          <b>Google</b> provides sign-in.
        </li>
        <li>
          <b>Supabase</b> provides account sign-in sessions and the database that stores your email, the
          invite list, and your saved maps.
        </li>
        <li>
          <b>Anthropic</b> provides the Claude AI model that builds each map. The article text, link, or
          idea you submit is sent to Anthropic's API to be analyzed. Before a map is published, the app also
          opens the pages it cites and sends their text to Anthropic's API to check that each source says
          what the map says it does. To research the debate, the model
          runs web searches and may open the article link and other public web pages. Under Anthropic's
          commercial terms, data sent through its API is not used to train its models by default, and
          Anthropic keeps it only for a limited period under its own policies.
        </li>
        <li>
          <b>Vercel</b> hosts the website and runs the app's server code.
        </li>
      </ul>
      <p>
        We may also disclose information if the law requires it, or to protect the rights, safety, or
        property of our users, us, or others. If {APP} is ever transferred to another owner, this policy
        will continue to apply to information collected under it.
      </p>

      <h2>Google user data</h2>
      <p>
        {APP}'s use and transfer to any other app of information received from Google APIs will adhere to
        the <a href={GOOGLE_POLICY}>Google API Services User Data Policy</a>, including the Limited Use
        requirements.
      </p>
      <p>Specifically, the information we receive from Google (your email address, name, and profile picture):</p>
      <ul>
        <li>is used only to sign you in, identify your account, and check your access to {APP};</li>
        <li>is not sold, and is not used or transferred for advertising, including personalized ads;</li>
        <li>is not used to determine creditworthiness or for lending purposes;</li>
        <li>is not used to develop, improve, or train generalized AI or machine learning models;</li>
        <li>
          is not transferred to anyone except the service providers listed above as needed to run the app, or
          as required by law; and
        </li>
        <li>is not read by people, except with your permission, for security purposes, or to comply with the law.</li>
      </ul>

      <h2>Cookies and browser storage</h2>
      <p>
        The app stores a sign-in session in your browser so you stay signed in. We do not use advertising
        cookies or third-party tracking on {APP}.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep your maps until you delete them, and your account and invite information until you ask us to
        remove it or we close the service. Server logs are kept for a limited time by our hosting provider.
        Copies may remain in backups for a short period after deletion.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>You can delete any of your maps in the app at any time.</li>
        <li>
          You can ask us for a copy of your information, to correct it, or to delete your account and
          everything tied to it, by emailing <Mail />. We will respond within 30 days.
        </li>
        <li>
          You can disconnect {APP} from your Google account at any time
          at <a href="https://myaccount.google.com/connections">myaccount.google.com/connections</a>.
        </li>
      </ul>

      <h2>Security</h2>
      <p>
        Data is encrypted in transit. Your maps and the invite list sit in a database that the public website
        cannot read directly; only the app's server can reach them, after it checks who you are. No system is
        perfectly secure, but we take reasonable steps to protect your information.
      </p>

      <h2>Children</h2>
      <p>
        {APP} is not directed to children under 13, and we do not knowingly collect information from them. If
        you believe a child has given us information, contact us and we will delete it.
      </p>

      <h2>Where data is processed</h2>
      <p>
        {APP} is operated from the United States, and our service providers may process data in the United
        States and other countries.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we will update the date at the top. If a change materially affects how we
        use your information, we will let you know in the app or by email before it takes effect.
      </p>

      <h2>Contact</h2>
      <p>
        Questions or requests: <Mail />.
      </p>
    </>
  );
}

function Terms() {
  const { operator } = FACTS;
  return (
    <>
      <h1>{APP} Terms of Service</h1>
      <p className="meta">Effective {FACTS.effective}</p>

      <p>
        These terms cover your use of {APP} at <a href={APP_URL}>{APP_URL}</a>, run by {operator} ("we",
        "us"). By signing in and using the app, you agree to them. Please also read
        our <a href="/rivals/privacy">Privacy Policy</a>.
      </p>

      <h2>The service</h2>
      <p>
        {APP} takes an article you provide and uses AI to produce a map of the debate around it: the main
        claim, where the article argues, where informed people disagree, and the sources behind each side.
        The app is an early, invite-only service. It may change, have interruptions, or be discontinued.
      </p>

      <h2>Who can use it</h2>
      <p>
        You need a Google account and an invitation. You must be at least 13 years old, and if you are under
        18 (or the age of majority where you live), a parent or guardian must agree to these terms for you.
        You are responsible for activity on your account.
      </p>

      <h2>Limits</h2>
      <p>
        Each invited account has a monthly limit on new maps. We may change limits, or suspend or remove
        access, at our discretion, including if an account is used in a way that breaks these terms.
      </p>

      <h2>Your content</h2>
      <p>
        You keep whatever rights you have in what you submit (article text, links, and ideas). You give us
        permission to store it, process it, and send it to our service providers (as described in the Privacy
        Policy) in order to build and show your maps. Only submit content you have the right to use. Pasting
        an article for your own private analysis is the intended use. Do not submit other people's private or
        sensitive personal information.
      </p>

      <h2>AI-generated maps</h2>
      <p>
        Maps are produced by an AI model with automated web research. They can be incomplete, out of date,
        or wrong, including about what a source says. A map summarizes viewpoints; it is not a statement of
        our views and not professional, legal, medical, or financial advice. Check the cited sources before
        relying on a map. Links in a map go to third-party sites we do not control.
      </p>

      <h2>Acceptable use</h2>
      <p>Do not:</p>
      <ul>
        <li>use the app to break the law or to harass, defame, or harm anyone;</li>
        <li>try to get around monthly limits, share your access, or sign in as someone else;</li>
        <li>attack, overload, probe, or reverse-engineer the service, or scrape it with automated tools;</li>
        <li>use the output to build a competing AI product or train AI models; or</li>
        <li>use the app in a way that violates the usage policies of our AI provider, Anthropic.</li>
      </ul>

      <h2>Our property</h2>
      <p>
        The app, its design, and its code belong to {operator}. You may use, save, and share the maps you
        make for personal, non-commercial purposes.
      </p>

      <h2>Cost</h2>
      <p>
        {APP} is currently free for invited users. If we introduce paid plans, we will tell you in advance,
        and nothing will be charged without your agreement.
      </p>

      <h2>Ending your use</h2>
      <p>
        You can stop using the app at any time and ask us to delete your account (see the Privacy Policy). We
        may suspend or end your access at any time. The sections on your content, AI-generated maps,
        disclaimers, limitation of liability, and governing law continue to apply after your use ends.
      </p>

      <h2>Disclaimers</h2>
      <p className="caps">
        The service is provided "as is" and "as available," without warranties of any kind, express or
        implied, including warranties of merchantability, fitness for a particular purpose, accuracy, and
        non-infringement.
      </p>

      <h2>Limitation of liability</h2>
      <p className="caps">
        To the fullest extent the law allows, {operator} will not be liable for any indirect, incidental,
        special, consequential, or punitive damages, or for lost data, profits, or revenue, arising from your
        use of the service. Our total liability for any claim about the service is limited to the greater of
        the amount you paid us in the 12 months before the claim or $50.
      </p>

      <h2>Indemnity</h2>
      <p>
        If someone brings a claim against us because of content you submitted or your breach of these terms,
        you agree to cover our reasonable losses and costs from that claim.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of {FACTS.state}, without regard to its conflict of
        law rules. Any dispute will be handled in the state or federal courts located in {FACTS.state}, unless
        the law where you live requires otherwise.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms. We will change the date at the top, and for material changes we will let
        you know in the app or by email. Continuing to use the app after a change means you accept the new
        terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions: <Mail />.
      </p>
    </>
  );
}

export default function Legal({ page }) {
  React.useEffect(() => {
    document.title = `${APP} ${page === "terms" ? "Terms of Service" : "Privacy Policy"} · ${FACTS.short}`;
  }, [page]);
  return (
    <div className="legal">
      <style>{CSS}</style>
      <header className="top">
        <div className="wrap top-row">
          <a className="brand" href="/" aria-label="Varda Group home">
            <b>Varda</b> Group
          </a>
          <nav>
            <a href="/rivals/privacy" aria-current={page === "privacy" ? "page" : undefined}>Privacy</a>
            <a href="/rivals/terms" aria-current={page === "terms" ? "page" : undefined}>Terms</a>
          </nav>
        </div>
      </header>
      <main className="wrap doc">{page === "terms" ? <Terms /> : <Privacy />}</main>
      <footer className="foot">
        <div className="wrap">
          © {new Date().getFullYear()} {FACTS.short} · <a href={APP_URL}>{APP}</a>
        </div>
      </footer>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Spectral:wght@600;700&family=Archivo:wght@400;600&display=swap');
:root{--ink:#15252B;--petrol:#0E4A5A;--brass:#A87F2E;--paper:#FFFFFF;--slate:#4B5B61;--line:#D5DDE0}
*{box-sizing:border-box}
body{margin:0;background:var(--paper)}
.legal{font-family:'Archivo',system-ui,sans-serif;font-size:17px;line-height:1.65;color:var(--ink);background:var(--paper)}
.wrap{max-width:760px;margin:0 auto;padding:0 20px}
.top{border-bottom:1px solid var(--line)}
.top-row{display:flex;align-items:center;justify-content:space-between;height:64px;gap:16px}
.brand{font-family:'Spectral',Georgia,serif;font-size:22px;color:var(--ink);text-decoration:none}
.top nav{display:flex;gap:18px;font-size:15px}
.top nav a{color:var(--slate);text-decoration:none}
.top nav a[aria-current]{color:var(--ink);font-weight:600;border-bottom:2px solid var(--brass)}
.doc{padding:48px 20px 72px}
.doc h1{font-family:'Spectral',Georgia,serif;font-weight:600;font-size:clamp(30px,5vw,42px);line-height:1.2;margin:0}
.doc h2{font-family:'Spectral',Georgia,serif;font-weight:600;font-size:24px;line-height:1.25;margin:40px 0 10px}
.doc p{margin:0 0 14px}
.doc ul{margin:0 0 14px;padding-left:22px}
.doc li{margin-bottom:8px}
.doc a{color:var(--petrol)}
.doc .meta{color:var(--slate);margin:8px 0 28px}
.doc .caps{font-size:15.5px}
a:focus-visible{outline:3px solid var(--brass);outline-offset:3px}
.foot{border-top:1px solid var(--line);padding:24px 0;font-size:14px;color:var(--slate)}
.foot a{color:var(--slate)}
`;

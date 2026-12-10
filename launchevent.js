/*
 * Groundswell Engineers – Outlook signature add-in
 * -------------------------------------------------
 * This one file holds EVERYTHING you normally need to change:
 *   1. SETTINGS  – company details, logo, disclaimer
 *   2. BANNERS   – seasonal / campaign banners with start and end dates
 *   3. STAFF     – one entry per person (title, mobile, show mobile, sign-off)
 *
 * Editing tips:
 *   - Keep the quote marks "like this" and the comma at the end of each line.
 *   - true / false have no quote marks.
 *   - Email addresses in STAFF must be lower case.
 *   - After saving, Outlook can take up to a few hours to pick up changes
 *     (it caches add-in files). Restarting Outlook usually speeds this up.
 */

/* ============================== 1. SETTINGS ============================== */
var SETTINGS = {
  // Where these files are hosted (no slash on the end). Filled in at setup.
  baseUrl: "https://hbajzath.github.io/signature",

  officePhone: "02 4070 9191",
  websiteText: "GroundswellEngineers.com.au",
  websiteUrl: "https://www.groundswellengineers.com.au",
  address: "54 Hudson Street, Hamilton NSW",

  logoFile: "logo.png",
  logoWidth: 341,          // pixels, as shown in the email
  logoHeight: 62,

  disclaimer:
    "This email and any attachments are confidential and may be legally privileged. " +
    "If you are not the intended recipient, please notify the sender immediately and delete this email. " +
    "Any unauthorised use, disclosure or copying is prohibited. " +
    "While we take precautions, we do not guarantee this email is free from viruses or errors.",

  // Colours and font (match the current Groundswell signature)
  textColour: "#0f4761",
  signOffColour: "#404040",
  linkColour: "#467886",
  disclaimerColour: "#2b5b80",
  font: "'Avenir Next LT Pro', 'Avenir Next', Avenir, Aptos, Calibri, Arial, sans-serif",
  nameFont: "'Avenir Next LT Pro Demi', 'Avenir Next LT Pro', 'Avenir Next', Avenir, Aptos, Calibri, Arial, sans-serif"
};

/* ============================== 2. BANNERS =============================== */
/*
 * A banner shows under the logo between its start and end dates (inclusive).
 * Upload the image to the GitHub repository first (600 px wide works well).
 *
 *   image:          the image file name as uploaded to GitHub
 *   start / end:    "YYYY-MM-DD"
 *   link:           web page the banner opens when clicked ("" for none)
 *   alt:            text shown if images are blocked
 *   width:          display width in pixels
 *   newEmailsOnly:  true = not on replies/forwards (keeps threads tidy)
 *   onlyFor:        [] = everyone, or a list of emails e.g. ["hbajzath@gseng.com.au"]
 *
 */
var BANNERS = [
  {
    image: "christmas-2026.png",
    start: "2026-12-09",
    end: "2027-01-05",
    link: "",
    alt: "Season's Greetings - our office will be closed from Wednesday 23 December to Tuesday 5 January 2027",
    width: 680,
    newEmailsOnly: false,
    onlyFor: []
  },

  // Copy the block above for the next banner, e.g. an Easter closure.
];

/* =============================== 3. STAFF ================================ */
/*
 *   name:        as it should appear
 *   title:       job title line
 *   phone:       "" uses the office number above; or a direct line
 *   mobile:      mobile number ("" if none)
 *   showMobile:  true / false
 *   signOff:     e.g. "Kind regards," or "Cheers," – "" for none
 *   extraLine:   optional line under the title (qualifications etc.) – "" for none
 *
 * Anyone not listed still gets a signature with their Outlook name and email.
 */
var STAFF = {
  "abrown@gseng.com.au": {
    name: "Andrew Brown",
    title: "Director | Principal Civil & Environmental Engineer",
    phone: "",
    mobile: "0407 780 100",
    showMobile: true,
    signOff: "Cheers,",
    extraLine: ""
  },
  "amonteath@gseng.com.au": {
    name: "Andrew Monteath",
    title: "Senior Civil Engineer",
    phone: "",
    mobile: "0408 380 238",
    showMobile: true,
    signOff: "Regards,",
    extraLine: ""
  },
  "ajones@gseng.com.au": {
    name: "Austin Jones",
    title: "Undergraduate Civil Engineer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "bclark@gseng.com.au": {
    name: "Ben Clark",
    title: "Director | Principal Civil Engineer",
    phone: "",
    mobile: "0405 534 055",
    showMobile: true,
    signOff: "Regards,",
    extraLine: ""
  },
  "bbalcombe@gseng.com.au": {
    name: "Brittany Balcombe",
    title: "Principal Civil & Environmental Engineer",
    phone: "",
    mobile: "0432 806 753",
    showMobile: true,
    signOff: "Thanks,",
    extraLine: ""
  },
  "cwalker-healion@gseng.com.au": {
    name: "Ciaran Walker Healion",
    title: "Senior Civil Draftsperson",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "",
    extraLine: ""
  },
  "dhall@gseng.com.au": {
    name: "Daniel Hall",
    title: "Senior Civil Draftsperson",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "dnicol@gseng.com.au": {
    name: "Danielle Nicol",
    title: "Civil & Environmental Engineer",
    phone: "",
    mobile: "0447 174 088",
    showMobile: true,
    signOff: "Thanks,",
    extraLine: ""
  },
  "djarvis@gseng.com.au": {
    name: "Dean Jarvis",
    title: "Principal Civil Engineer",
    phone: "",
    mobile: "0409 741 813",
    showMobile: true,
    signOff: "Regards,",
    extraLine: ""
  },
  "edoolan@gseng.com.au": {
    name: "Emma Doolan",
    title: "Civil Engineer",
    phone: "",
    mobile: "0458 422 904",
    showMobile: true,
    signOff: "Cheers,",
    extraLine: ""
  },
  "hbajzath@gseng.com.au": {
    name: "Holly Bajzath",
    title: "Business Support | Office Coordinator",
    phone: "",
    mobile: "0434 033 499",
    showMobile: true,
    signOff: "Cheers,",
    extraLine: ""
  },
  "jbevitt@gseng.com.au": {
    name: "Jack Bevitt",
    title: "Civil Designer",
    phone: "",
    mobile: "0412 354 005",
    showMobile: true,
    signOff: "Regards,",
    extraLine: ""
  },
  "jkind@gseng.com.au": {
    name: "Jack Kind",
    title: "Civil Draftsperson",
    phone: "",
    mobile: "0431 214 221",
    showMobile: true,
    signOff: "Regards,",
    extraLine: ""
  },
  "jryall@gseng.com.au": {
    name: "James Ryall",
    title: "Civil Draftsperson",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "jbuchanan@gseng.com.au": {
    name: "Jed Buchanan",
    title: "Civil Engineer",
    phone: "",
    mobile: "0467 027 386",
    showMobile: true,
    signOff: "Regards,",
    extraLine: ""
  },
  "jpusmaz@gseng.com.au": {
    name: "Jo Pusmaz",
    title: "Bookkeeper",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Thanks,",
    extraLine: ""
  },
  "jhoey@gseng.com.au": {
    name: "Jordan Hoey",
    title: "Principal Civil Engineer",
    phone: "",
    mobile: "0401 915 000",
    showMobile: true,
    signOff: "Thanks,",
    extraLine: ""
  },
  "kboersma@gseng.com.au": {
    name: "Kaatje Boersma",
    title: "Civil Engineer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "lduggan@gseng.com.au": {
    name: "Lach Duggan",
    title: "Undergraduate Civil Engineer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "lbrest@gseng.com.au": {
    name: "Laura Brest",
    title: "Business Support Lead",
    phone: "",
    mobile: "0411 696 304",
    showMobile: true,
    signOff: "Cheers,",
    extraLine: ""
  },
  "mdawber@gseng.com.au": {
    name: "Matthew Dawber",
    title: "Trainee Civil Draftsperson",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Thanks,",
    extraLine: ""
  },
  "ominett@gseng.com.au": {
    name: "Olivier Minett",
    title: "Undergraduate Engineer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "relnaggar@gseng.com.au": {
    name: "Ramy Elnaggar",
    title: "Trainee Civil Draftsperson",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "rhutchison@gseng.com.au": {
    name: "Reece Hutchison",
    title: "Civil Draftsperson",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "smurphy@gseng.com.au": {
    name: "Sam Murphy",
    title: "Undergraduate Civil & Environmental Engineer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "sspurr@gseng.com.au": {
    name: "Shane Spurr",
    title: "Civil Engineer",
    phone: "",
    mobile: "0402 762 213",
    showMobile: true,
    signOff: "Regards,",
    extraLine: ""
  },
  "scroft@gseng.com.au": {
    name: "Sophie Croft",
    title: "Civil Engineer",
    phone: "",
    mobile: "0421 064 130",
    showMobile: true,
    signOff: "Regards,",
    extraLine: ""
  },
  "tsquires@gseng.com.au": {
    name: "Tanya Squires",
    title: "Senior Civil Designer",
    phone: "",
    mobile: "0418 970 766",
    showMobile: true,
    signOff: "Kind regards,",
    extraLine: ""
  },
  "wday@gseng.com.au": {
    name: "Will Day",
    title: "Civil Engineer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "wcrittenden@gseng.com.au": {
    name: "William Crittenden",
    title: "Civil Designer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "ypongpinyosak@gseng.com.au": {
    name: "Yotin Pongpinyosak",
    title: "Civil Engineer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
    extraLine: ""
  },
  "zjames@gseng.com.au": {
    name: "Zenita James",
    title: "Executive Assistant to Andrew Brown",
    phone: "",
    mobile: "0493 164 569",
    showMobile: true,
    signOff: "Cheers,",
    extraLine: ""
  },
};

/* ======================================================================== */
/*                 You shouldn't need to edit below this line               */
/* ======================================================================== */

function gsEscape(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function gsUrl(path) {
  if (/^https?:\/\//i.test(path)) return path;
  return SETTINGS.baseUrl.replace(/\/+$/, "") + "/" + path.replace(/^\/+/, "");
}

function gsToday() {
  var d = new Date();
  var mm = ("0" + (d.getMonth() + 1)).slice(-2), dd = ("0" + d.getDate()).slice(-2);
  return d.getFullYear() + "-" + mm + "-" + dd;
}

function gsActiveBanners(email, isReply) {
  var today = gsToday(), out = [];
  for (var i = 0; i < BANNERS.length; i++) {
    var b = BANNERS[i];
    if (!b || !b.image) continue;
    if (b.start && today < b.start) continue;
    if (b.end && today > b.end) continue;
    if (isReply && b.newEmailsOnly) continue;
    if (b.onlyFor && b.onlyFor.length && b.onlyFor.map(function (e) { return String(e).toLowerCase(); }).indexOf(email) < 0) continue;
    out.push(b);
  }
  return out;
}

function gsTelHref(num) {
  var digits = String(num).replace(/[^\d+]/g, "");
  if (digits.charAt(0) === "0") digits = "+61" + digits.slice(1);
  return "tel:" + digits;
}

/* Builds the signature HTML. person = STAFF entry (or fallback), email = lower-case address. */
function gsBuildSignature(person, email, isReply) {
  var S = SETTINGS, f = S.font, t = S.textColour, l = S.linkColour;
  var base = "font-family:" + f + ";font-size:11pt;line-height:1.35;color:" + t + ";";
  var lab = "font-family:" + f + ";font-size:11pt;color:" + t + ";padding:0 4px 0 0;vertical-align:top;white-space:nowrap;";
  var val = "font-family:" + f + ";font-size:11pt;color:" + t + ";padding:0;vertical-align:top;";
  var a = "color:" + l + ";text-decoration:underline;";
  var phone = person.phone || S.officePhone;

  var h = '<div style="' + base + '">';
  if (person.signOff) h += '<p style="margin:0 0 12pt 0;' + base + 'color:' + S.signOffColour + ';">' + gsEscape(person.signOff) + "</p>";

  h += '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;' + base + '">';
  h += '<tr><td colspan="2" style="' + val + 'font-family:' + S.nameFont + ';font-weight:bold;">' + gsEscape(person.name) + "</td></tr>";
  if (person.title) h += '<tr><td colspan="2" style="' + val + '">' + gsEscape(person.title) + "</td></tr>";
  if (person.extraLine) h += '<tr><td colspan="2" style="' + val + '">' + gsEscape(person.extraLine) + "</td></tr>";
  // Contact lines in their own small table so P/M/E line up neatly
  var c = '<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">';
  if (phone) c += '<tr><td width="24" style="' + lab + 'width:24px;">P:</td><td style="' + val + '"><a href="' + gsTelHref(phone) + '" style="color:' + t + ';text-decoration:none;">' + gsEscape(phone) + "</a></td></tr>";
  if (person.showMobile && person.mobile) c += '<tr><td width="24" style="' + lab + 'width:24px;">M:</td><td style="' + val + '"><a href="' + gsTelHref(person.mobile) + '" style="color:' + t + ';text-decoration:none;">' + gsEscape(person.mobile) + "</a></td></tr>";
  c += '<tr><td width="24" style="' + lab + 'width:24px;">E:</td><td style="' + val + '"><a href="mailto:' + gsEscape(email) + '" style="' + a + '">' + gsEscape(email) + "</a></td></tr>";
  c += "</table>";
  h += '<tr><td colspan="2" style="padding:0;">' + c + "</td></tr>";
  h += '<tr><td colspan="2" style="' + val + '"><a href="' + gsEscape(S.websiteUrl) + '" style="' + a + '">' + gsEscape(S.websiteText) + "</a></td></tr>";
  if (S.address) h += '<tr><td colspan="2" style="' + val + '">' + gsEscape(S.address) + "</td></tr>";
  h += '<tr><td colspan="2" style="padding:6px 0 0 0;"><a href="' + gsEscape(S.websiteUrl) + '"><img src="' + gsUrl(S.logoFile) + '" width="' + S.logoWidth + '" height="' + S.logoHeight + '" alt="Groundswell Engineers" style="display:block;border:0;width:' + S.logoWidth + 'px;max-width:100%;height:auto;"></a></td></tr>';

  var banners = gsActiveBanners(email, isReply);
  for (var i = 0; i < banners.length; i++) {
    var b = banners[i], w = b.width || 600;
    var img = '<img src="' + gsUrl(b.image) + '" width="' + w + '" alt="' + gsEscape(b.alt || "") + '" style="display:block;border:0;width:100%;max-width:' + w + 'px;height:auto;">';
    if (b.link) img = '<a href="' + gsEscape(b.link) + '">' + img + "</a>";
    h += '<tr><td colspan="2" style="padding:10px 0 0 0;">' + img + "</td></tr>";
  }
  h += "</table>";

  if (S.disclaimer) h += '<p style="margin:12pt 0 0 0;font-family:' + f + ";font-size:9pt;line-height:1.3;color:" + S.disclaimerColour + ';max-width:900px;">' + gsEscape(S.disclaimer) + "</p>";
  h += "</div>";
  return h;
}

function gsPersonFor(email, displayName) {
  var p = STAFF[email];
  if (p) return p;
  return { name: displayName || email, title: "", phone: "", mobile: "", showMobile: false, signOff: "Kind regards,", extraLine: "" };
}

/* ----------------------------- Outlook event ----------------------------- */
function onNewMessageComposeHandler(event) {
  var done = false;
  function finish() { if (!done) { done = true; event.completed(); } }

  try {
    var mailbox = Office.context.mailbox;
    var item = mailbox.item;
    var email = String(mailbox.userProfile.emailAddress || "").toLowerCase();
    var person = gsPersonFor(email, mailbox.userProfile.displayName);
    var platform = Office.context.platform;
    var isMobile = platform === Office.PlatformType.Android || platform === Office.PlatformType.iOS;

    var insert = function (isReply) {
      var html = gsBuildSignature(person, email, isReply);
      item.body.setSignatureAsync(html, { coercionType: Office.CoercionType.Html }, function () {
        // Stop Outlook also adding the person's own built-in signature (desktop/web only)
        if (!isMobile && item.disableClientSignatureAsync) {
          item.disableClientSignatureAsync(function () { finish(); });
        } else {
          finish();
        }
      });
    };

    // On phones, insert straight away (no reply check) to keep it simple and fast.
    // Elsewhere, check new vs reply, but never wait more than 3 seconds for the answer.
    if (!isMobile && item.getComposeTypeAsync) {
      var answered = false;
      var timer = setTimeout(function () { if (!answered) { answered = true; insert(false); } }, 3000);
      try {
        item.getComposeTypeAsync(function (r) {
          if (answered) return;
          answered = true; clearTimeout(timer);
          var type = r && r.status === Office.AsyncResultStatus.Succeeded && r.value ? r.value.composeType : "newMail";
          insert(type === "reply" || type === "forward");
        });
      } catch (e2) {
        if (!answered) { answered = true; clearTimeout(timer); insert(false); }
      }
    } else {
      insert(false);
    }
  } catch (e) {
    finish();
  }
}

// Register the handler with Outlook (all platforms)
if (typeof Office !== "undefined" && Office.actions && Office.actions.associate) {
  Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
}

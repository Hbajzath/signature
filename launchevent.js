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

  logoFile: "logo-badge.png",
  logoWidth: 357,          // pixels, as shown in the email
  logoHeight: 74,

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
 *   signOff:     e.g. "Kind regards," or "Cheers," – "" for none.
 *                Use \n for a second line, e.g. "Cheers,\nZen"
 *   extraLine:   optional line under the title (qualifications etc.) – "" for none
 *   turnedOff:   optional – add  turnedOff: true  to stop the add-in for that person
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
  "jterry@gseng.com.au": {
    name: "Josh Terry",
    title: "Flood Engineer",
    phone: "",
    mobile: "",
    showMobile: false,
    signOff: "Regards,",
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
    extraLine: "",
    turnedOff: true   // Laura asked for no automatic signature (16 Dec 2026)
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
    signOff: "Cheers,\nZen",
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
function gsBuildSignature(person, email, isReply, srcFor) {
  srcFor = srcFor || gsUrl;
  var S = SETTINGS, f = S.font, t = S.textColour, l = S.linkColour;
  var base = "font-family:" + f + ";font-size:11pt;line-height:1.35;color:" + t + ";";
  var lab = "font-family:" + f + ";font-size:11pt;color:" + t + ";padding:0 4px 0 0;vertical-align:top;white-space:nowrap;";
  var val = "font-family:" + f + ";font-size:11pt;color:" + t + ";padding:0;vertical-align:top;";
  var a = "color:" + l + ";text-decoration:underline;";
  var phone = person.phone || S.officePhone;

  var h = '<div style="' + base + '">';
  if (person.signOff) h += '<p style="margin:0 0 12pt 0;' + base + 'color:' + S.signOffColour + ';">' + gsEscape(person.signOff).replace(/\n/g, "<br>") + "</p>";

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
  h += '<tr><td colspan="2" style="padding:6px 0 0 0;"><a href="' + gsEscape(S.websiteUrl) + '"><img src="' + srcFor(S.logoFile) + '" width="' + S.logoWidth + '" height="' + S.logoHeight + '" alt="Groundswell Engineers" style="display:block;border:0;width:' + S.logoWidth + 'px;max-width:100%;height:auto;"></a></td></tr>';

  var banners = gsActiveBanners(email, isReply);
  for (var i = 0; i < banners.length; i++) {
    var b = banners[i], w = b.width || 600;
    var img = '<img src="' + srcFor(b.image) + '" width="' + w + '" alt="' + gsEscape(b.alt || "") + '" style="display:block;border:0;width:100%;max-width:' + w + 'px;height:auto;">';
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
    if (person.turnedOff) { finish(); return; }   // this person manages their own signature
    var platform = Office.context.platform;
    var isMobile = platform === Office.PlatformType.Android || platform === Office.PlatformType.iOS;

    var insert = function (isReply) {
      // Images to embed: the logo plus any banner showing today
      var files = [SETTINGS.logoFile];
      var active = gsActiveBanners(email, isReply);
      for (var i = 0; i < active.length; i++) files.push(active[i].image);

      var cids = {};   // file -> attachment name, once attached
      var idx = 0;
      var next = function () {
        if (idx >= files.length) { finishSignature(); return; }
        var file = files[idx++];
        var img = IMAGES[file];
        if (!img || !item.addFileAttachmentFromBase64Async) { next(); return; }
        try {
          item.addFileAttachmentFromBase64Async(img.data, img.name, { isInline: true }, function (r) {
            if (r && r.status === Office.AsyncResultStatus.Succeeded) cids[file] = img.name;
            next();
          });
        } catch (e3) { next(); }
      };

      var finishSignature = function () {
        // Embedded image if attached, otherwise fall back to the GitHub link
        var srcFor = function (file) { return cids[file] ? "cid:" + cids[file] : gsUrl(file); };
        var html = gsBuildSignature(person, email, isReply, srcFor);
        item.body.setSignatureAsync(html, { coercionType: Office.CoercionType.Html }, function () {
          // Stop Outlook also adding the person's own built-in signature (desktop/web only)
          if (!isMobile && item.disableClientSignatureAsync) {
            item.disableClientSignatureAsync(function () { finish(); });
          } else {
            finish();
          }
        });
      };

      next();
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



/* ======================================================================== */
/*  EMBEDDED IMAGES – put inside each email so they always show.            */
/*  Generated by Claude. Keys match the file names used above. A banner     */
/*  that isn't listed here is linked from GitHub instead.                   */
/* ======================================================================== */
var IMAGES = {
  "logo-badge.png": { name: "gs-logo.png", data: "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" },
  "christmas-2026.png": { name: "gs-banner-christmas-2026.jpg", data: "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" }
};

// Tell Office the add-in has loaded (needed by the Outlook phone apps), then register the handler
if (typeof Office !== "undefined" && Office.onReady) {
  try { Office.onReady(); } catch (e) {}
}
if (typeof Office !== "undefined" && Office.actions && Office.actions.associate) {
  Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
}

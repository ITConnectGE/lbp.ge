(function () {
  "use strict";

  var lang = /^\/ru(\/|$)/.test(window.location.pathname) ? "ru" : (window.location.pathname.indexOf("/ka") === 0 ? "ka" : "en");
  var base = "/" + lang + "/";

  // Desktop footer
  var footer = document.querySelector(".footer");
  if (footer) {
    footer.innerHTML =
      '<div class="footer-top">' +
        '<div class="footer-col footer-brand">' +
          '<img src="/img/iconi.png" alt="LBP" class="footer-logo" />' +
          '<p id="footerAbout" class="footer-tagline">Legal &amp; Business Partners — Your trusted legal advisors in Georgia and beyond.</p>' +
          '<ul class="footer-social">' +
            '<li><a href="https://www.linkedin.com/company/lbp-law-office/?viewAsMember=true" target="_blank" rel="noopener noreferrer"><img src="/img/linked.svg" alt="LinkedIn" /></a></li>' +
            '<li><a href="https://www.facebook.com/LBPLawOffice" target="_blank" rel="noopener noreferrer"><img src="/img/facebook.svg" alt="Facebook" /></a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4 class="footer-heading" id="footerQuickLinks">Quick Links</h4>' +
          '<ul class="footer-links">' +
            '<li><a href="' + base + '#about" id="footerLinkAbout">About</a></li>' +
            '<li><a href="' + base + '#founder" id="footerLinkFounder">Founder</a></li>' +
            '<li><a href="' + base + '#services" id="footerLinkServices">Services</a></li>' +
            '<li><a href="' + base + 'vacancies/" id="footerLinkCareers">Careers</a></li>' +
            '<li><a href="' + base + 'contact/" id="footerLinkLocation">Contact</a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4 class="footer-heading" id="footerBlogHeading">Publications</h4>' +
          '<ul class="footer-links">' +
            '<li><a href="' + base + 'blog/UnsignedContract/" id="footerBlog1">No One Signed the Contract</a></li>' +
            '<li><a href="' + base + 'blog/CryptoExchangeLicence/" id="footerBlog2">Cryptocurrency Exchange Loses Its License</a></li>' +
            '<li><a href="' + base + 'blog/ForeignBranchRegistration/" id="footerBlog3">Registration of a Foreign Company&#39;s Branch in Georgia</a></li>' +
            '<li><a href="' + base + 'blog/TaxInspection/" id="footerBlog4">A Tax Inspector Is at the Company</a></li>' +
            '<li><a href="' + base + 'blog/InsolvencyProcedure/" id="footerBlog5">Insolvency (Bankruptcy) Procedure in Georgia</a></li>' +
            '<li><a href="' + base + 'blog/ClientDatabaseTheft/" id="footerBlog6">An Employee Took the Client Base to a Competitor</a></li>' +
            '<li><a href="' + base + 'blog/" id="footerBlogAll">All publications</a></li>' +
          '</ul>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4 class="footer-heading" id="footerContactHeading">Contact</h4>' +
          '<ul class="footer-contact">' +
            '<li><img src="/img/email.svg" alt="" class="footer-icon" /><a href="mailto:info@lbp.ge">info@lbp.ge</a></li>' +
            '<li><img src="/img/phone.svg" alt="" class="footer-icon" /><a href="tel:+995595223333">+995-595-223-333</a></li>' +
            '<li><img src="/img/map.svg" alt="" class="footer-icon" /><a href="https://maps.app.goo.gl/AnhwgwAYG85u4NQQ8" target="_blank" id="footerAddress">37m Ilia Chavchavadze Ave, Tbilisi 0179</a></li>' +
            '<li><img src="/img/whatsapp.svg" alt="" class="footer-icon" /><a href="https://wa.me/995595223333" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>' +
            '<li><img src="/img/telegram.svg" alt="" class="footer-icon" /><a href="https://t.me/FCCC27" target="_blank" rel="noopener noreferrer">Telegram</a></li>' +
            '<li><img src="/img/signal.svg" alt="" class="footer-icon" /><a href="https://signal.me/#p/+995595223333" target="_blank" rel="noopener noreferrer">Signal</a></li>' +
          '</ul>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<p>&copy; 2025 LBP — Legal &amp; Business Partners. All rights reserved.</p>' +
        '<div class="footer-legal-links">' +
          '<a href="' + base + 'privacy-policy/" id="footerPrivacyPolicy">Privacy Policy</a>' +
          '<span class="separator">|</span>' +
          '<a href="' + base + 'cookie-policy/" id="footerCookiePolicy">Cookie Policy</a>' +
        '</div>' +
      '</div>';
  }

  // Mobile footer
  var footerMobile = document.querySelector(".footer-mobile");
  if (footerMobile) {
    footerMobile.innerHTML =
      '<ul class="footer-mobile-links">' +
        '<li><a href="mailto:info@lbp.ge"><img src="/img/email.svg" alt="Email" /></a></li>' +
        '<li><a href="tel:+995595223333"><img src="/img/phone.svg" alt="Phone" /></a></li>' +
        '<li><a href="https://wa.me/995595223333" target="_blank" rel="noopener noreferrer"><img src="/img/whatsapp.svg" alt="WhatsApp" /></a></li>' +
        '<li><a href="https://t.me/FCCC27" target="_blank" rel="noopener noreferrer"><img src="/img/telegram.svg" alt="Telegram" /></a></li>' +
        '<li><a href="https://signal.me/#p/+995595223333" target="_blank" rel="noopener noreferrer"><img src="/img/signal.svg" alt="Signal" /></a></li>' +
        '<li><a href="https://www.linkedin.com/company/lbp-law-office/?viewAsMember=true" target="_blank" rel="noopener noreferrer"><img src="/img/linked.svg" alt="LinkedIn" /></a></li>' +
        '<li><a href="https://www.facebook.com/LBPLawOffice" target="_blank" rel="noopener noreferrer"><img src="/img/facebook.svg" alt="Facebook" /></a></li>' +
      '</ul>';
  }
})();

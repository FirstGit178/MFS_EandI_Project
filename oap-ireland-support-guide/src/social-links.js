const socialSupport = document.querySelector("#social-support");
const socialLinks = document.querySelector("#social-links");

if (socialSupport && socialLinks) {
  const updateSocialLinks = () => {
    socialLinks.hidden = !socialSupport.checked;
    socialSupport.setAttribute("aria-expanded", String(socialSupport.checked));
  };

  socialSupport.addEventListener("change", updateSocialLinks);
  updateSocialLinks();
}
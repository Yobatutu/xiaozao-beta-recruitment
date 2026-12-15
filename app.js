const questionnaire = document.querySelector('#signup');
const survey = document.querySelector('#tencent-survey');
const embed = document.querySelector('.questionnaire-embed');

const signupButton = document.querySelector('.signup-button');

function openQuestionnaire(event) {
  event.preventDefault();
  questionnaire.hidden = false;
  signupButton.setAttribute('aria-expanded', 'true');
  if (!survey.hasAttribute('src')) survey.src = survey.dataset.src;
  questionnaire.focus({ preventScroll: true });
  questionnaire.scrollIntoView({
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    block: 'start',
  });
  history.replaceState(null, '', '#signup');
}

signupButton.addEventListener('click', openQuestionnaire);
document.querySelector('.skip-link').addEventListener('click', openQuestionnaire);

survey.addEventListener('load', () => {
  if (!survey.hasAttribute('src')) return;
  embed.classList.add('is-ready');
  embed.setAttribute('aria-busy', 'false');
});

survey.addEventListener('error', () => {
  document.querySelector('.questionnaire-loading').textContent = '问卷暂未加载成功，可点击下方链接单独打开。';
  embed.setAttribute('aria-busy', 'false');
});

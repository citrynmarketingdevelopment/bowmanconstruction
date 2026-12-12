import { isValidReply } from './inquiry-validation';

const requiredFields = {
  name: 'Please Enter Your Name.',
  replyTo: 'Please Enter An Email Address Or Phone Number.',
  project: 'Please Tell Us A Little About Your Project.',
};

export function initializeContact() {
  const form = document.querySelector('#inquiry-form');
  if (!form) return () => {};

  // Carry the selected service into the existing quote-delivery form.
  const requestedService = new URLSearchParams(location.search).get('service');
  const normalizeService = value => value.toLowerCase().replaceAll('&', 'and');
  if (requestedService) {
    const serviceOption = [...form.elements.service.options].find(option => normalizeService(option.text) === normalizeService(requestedService));
    if (serviceOption) form.elements.service.value = serviceOption.value;
  }

  const status = document.querySelector('#inquiry-status');
  const summary = document.querySelector('#inquiry-errors');
  const submit = form.querySelector('[type="submit"]');
  let pending = false;

  function errorFor(name) {
    const value = form.elements[name].value.trim();
    if (!value) return requiredFields[name];
    if (name === 'replyTo' && !isValidReply(value)) return 'Please Enter A Valid Email Address Or Phone Number.';
    return '';
  }

  function showError(name, message) {
    const field = form.elements[name];
    const error = document.getElementById(`${name}-error`);
    field.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
    error.hidden = !message;
  }

  function validate() {
    const list = document.createElement('ul');
    for (const name of Object.keys(requiredFields)) {
      const message = errorFor(name);
      showError(name, message);
      if (!message) continue;

      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${form.elements[name].id}`;
      link.textContent = message;
      item.append(link);
      list.append(item);
    }

    summary.replaceChildren();
    summary.hidden = !list.childElementCount;
    if (summary.hidden) return true;

    const lead = document.createElement('p');
    lead.textContent = 'Please Check These Details:';
    summary.append(lead, list);
    summary.focus();
    return false;
  }

  function handleInput(event) {
    const field = event.target;
    if (Object.hasOwn(requiredFields, field.name) && field.getAttribute('aria-invalid') === 'true') {
      showError(field.name, errorFor(field.name));
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending || !validate()) return;

    pending = true;
    submit.disabled = true;
    submit.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your quote request…';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
      const values = Object.fromEntries(new FormData(form));
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: controller.signal,
      });

      if (response.status === 503) {
        status.textContent = 'Your quote request has not been sent. Please call (661) 361-7840 while online delivery is being connected.';
        return;
      }
      if (response.status === 429) {
        status.textContent = 'Please wait 15 minutes before trying again, or call (661) 361-7840.';
        return;
      }
      if (!response.ok || (await response.json()).ok !== true) throw new Error('Inquiry was not accepted');

      form.reset();
      for (const name of Object.keys(requiredFields)) form.elements[name].removeAttribute('aria-invalid');
      status.textContent = 'Thank You. Your quote request has been sent. We’ll Be In Touch About Your Project.';
    } catch {
      status.textContent = 'We Could Not Confirm Your quote request was sent. Your Details Are Still Here. Please Try Again Or Call (661) 361-7840.';
    } finally {
      clearTimeout(timer);
      pending = false;
      submit.disabled = false;
      submit.textContent = 'Request Quote';
      form.removeAttribute('aria-busy');
    }
  }

  form.addEventListener('input', handleInput);
  form.addEventListener('submit', handleSubmit);
  submit.disabled = false;
  return () => {
    form.removeEventListener('input', handleInput);
    form.removeEventListener('submit', handleSubmit);
  };
}

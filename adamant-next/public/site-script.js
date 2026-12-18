(() => {
  const siteContacts = window.__ADAMANT_SITE_CONTACTS__ || {};
  const sitePhoneHref =
    typeof siteContacts.phoneHref === "string" && siteContacts.phoneHref
      ? siteContacts.phoneHref
      : "#";
  const modalMarkup = `
    <div class="modal" id="estimate-modal" role="dialog" aria-modal="true" aria-labelledby="estimate-modal-title" hidden>
      <div class="modal__dialog modal__dialog--lead">
        <button class="modal__close" type="button" aria-label="Закрыть окно" data-modal-close>&times;</button>
        <div class="modal-lead" data-modal-state="form">
          <section class="modal-lead__content">
            <span class="modal-lead__icon" aria-hidden="true">
              <img src="/new-icons/estimate-day.png" alt="" loading="lazy" decoding="async">
            </span>
            <h2 id="estimate-modal-title">Оставьте заявку</h2>
            <p class="modal-lead__text">Мы свяжемся с вами, ответим на вопросы и подготовим бесплатный расчёт сметы.</p>
            <form class="modal-form modal-form--lead" data-form-kind="estimate">
              <label class="modal-field">
                <input type="text" name="name" autocomplete="name" placeholder="Ваше имя" aria-label="Ваше имя">
              </label>
              <label class="modal-field">
                <input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="Телефон *" aria-label="Телефон" required>
              </label>
              <label class="modal-field">
                <input type="text" name="service" placeholder="Услуга" aria-label="Услуга">
              </label>
              <label class="modal-field">
                <textarea name="message" rows="5" placeholder="Расскажите о вашем проекте" aria-label="Сообщение"></textarea>
              </label>
              <label class="modal-file">
                <input type="file" name="photos" accept="image/*" multiple>
                <span class="modal-file__button">Прикрепить фото</span>
                <span class="modal-file__summary" data-file-summary>Можно прикрепить до 5 фото</span>
              </label>
              <label class="modal-consent">
                <input type="checkbox" name="privacy" required>
                <span>Согласен на <a class="modal-consent__link" href="/consent">обработку персональных данных</a></span>
              </label>
              <button class="modal-submit" type="submit">Отправить заявку</button>
              <p class="modal-form__status" aria-live="polite"></p>
            </form>
          </section>
          <aside class="modal-lead__visual" aria-hidden="true">
            <img src="/request-house.webp" alt="" loading="lazy" decoding="async">
            <div class="modal-lead__benefits">
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--consult"></span>
                <div>
                  <strong>Бесплатная консультация</strong>
                  <p>Ответим на все ваши вопросы</p>
                </div>
              </div>
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--calc"></span>
                <div>
                  <strong>Точный расчёт сметы</strong>
                  <p>Подготовим смету под ваш проект</p>
                </div>
              </div>
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--clock"></span>
                <div>
                  <strong>Быстрый ответ</strong>
                  <p>Свяжемся с вами в течение 15 минут</p>
                </div>
              </div>
              <span class="modal-lead__secure">Данные используются только для обработки заявки</span>
            </div>
          </aside>
        </div>

        <section class="modal-result modal-result--success" data-modal-state="success" hidden>
          <div class="modal-result__mark" aria-hidden="true"></div>
          <h2>Заявка отправлена!</h2>
          <p>Спасибо! Мы получили вашу заявку и свяжемся с вами в ближайшее время.</p>
          <div class="modal-result__card">
            <span class="modal-result__card-icon modal-result__card-icon--phone"></span>
            <div>
              <strong>Что дальше?</strong>
              <p>Наш менеджер свяжется с вами в течение 15 минут в рабочее время (9:00 — 20:00).</p>
            </div>
          </div>
          <button class="modal-submit" type="button" data-modal-close>Вернуться на сайт</button>
        </section>

        <section class="modal-result modal-result--error" data-modal-state="error" hidden>
          <div class="modal-result__mark" aria-hidden="true"></div>
          <h2>Не удалось отправить заявку</h2>
          <p>Что-то пошло не так. Попробуйте отправить заявку еще раз или свяжитесь с нами другим способом.</p>
          <div class="modal-result__card">
            <span class="modal-result__card-icon modal-result__card-icon--signal"></span>
            <div>
              <strong>Что можно сделать?</strong>
              <p>Проверьте соединение или попробуйте снова через пару минут.</p>
            </div>
          </div>
          <button class="modal-submit" type="button" data-modal-retry>Попробовать снова</button>
          <a class="modal-submit modal-submit--secondary" href="${sitePhoneHref}">Позвонить нам</a>
        </section>
      </div>
    </div>

    <div class="modal" id="callback-modal" role="dialog" aria-modal="true" aria-labelledby="callback-modal-title" hidden>
      <div class="modal__dialog modal__dialog--lead">
        <button class="modal__close" type="button" aria-label="Закрыть окно" data-modal-close>&times;</button>
        <div class="modal-lead" data-modal-state="form">
          <section class="modal-lead__content">
            <span class="modal-lead__icon" aria-hidden="true">
              <img src="/new-icons/phone.png" alt="" loading="lazy" decoding="async">
            </span>
            <h2 id="callback-modal-title">Заказать<br>обратный звонок</h2>
            <p class="modal-lead__text">Оставьте номер телефона — мы перезвоним вам, ответим на вопросы и поможем с выбором решения.</p>
            <form class="modal-form modal-form--lead" data-form-kind="callback">
              <label class="modal-field">
                <input type="text" name="name" autocomplete="name" placeholder="Ваше имя" aria-label="Ваше имя">
              </label>
              <label class="modal-field">
                <input type="tel" name="phone" autocomplete="tel" inputmode="tel" placeholder="Телефон *" aria-label="Телефон" required>
              </label>
              <label class="modal-consent">
                <input type="checkbox" name="privacy" required>
                <span>Согласен на <a class="modal-consent__link" href="/consent">обработку персональных данных</a></span>
              </label>
              <button class="modal-submit" type="submit">Жду звонка</button>
              <p class="modal-form__status" aria-live="polite"></p>
            </form>
          </section>
          <aside class="modal-lead__visual" aria-hidden="true">
            <img src="/request-house.webp" alt="" loading="lazy" decoding="async">
            <div class="modal-lead__benefits">
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--clock"></span>
                <div>
                  <strong>Перезвоним в течение 10 минут</strong>
                  <p>Наш специалист свяжется с вами быстро и ответит на все вопросы</p>
                </div>
              </div>
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--consult"></span>
                <div>
                  <strong>Бесплатная консультация</strong>
                  <p>Проконсультируем по проектам, материалам и срокам строительства</p>
                </div>
              </div>
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--calc"></span>
                <div>
                  <strong>Поможем рассчитать стоимость проекта</strong>
                  <p>Подготовим точный расчет под ваш проект</p>
                </div>
              </div>
              <span class="modal-lead__secure">Ваши данные в безопасности</span>
            </div>
          </aside>
        </div>

        <section class="modal-result modal-result--success" data-modal-state="success" hidden>
          <div class="modal-result__mark" aria-hidden="true"></div>
          <h2>Заявка отправлена!</h2>
          <p>Спасибо! Мы получили вашу заявку и свяжемся с вами в ближайшее время.</p>
          <div class="modal-result__card">
            <span class="modal-result__card-icon modal-result__card-icon--phone"></span>
            <div>
              <strong>Что дальше?</strong>
              <p>Наш менеджер свяжется с вами в течение 15 минут в рабочее время (9:00 — 20:00).</p>
            </div>
          </div>
          <button class="modal-submit" type="button" data-modal-close>Вернуться на сайт</button>
        </section>

        <section class="modal-result modal-result--error" data-modal-state="error" hidden>
          <div class="modal-result__mark" aria-hidden="true"></div>
          <h2>Не удалось отправить заявку</h2>
          <p>Что-то пошло не так. Попробуйте отправить заявку еще раз или свяжитесь с нами другим способом.</p>
          <div class="modal-result__card">
            <span class="modal-result__card-icon modal-result__card-icon--signal"></span>
            <div>
              <strong>Что можно сделать?</strong>
              <p>Проверьте соединение или попробуйте снова через пару минут.</p>
            </div>
          </div>
          <button class="modal-submit" type="button" data-modal-retry>Попробовать снова</button>
          <a class="modal-submit modal-submit--secondary" href="${sitePhoneHref}">Позвонить нам</a>
        </section>
      </div>
    </div>

    <div class="modal" id="message-modal" role="dialog" aria-modal="true" aria-labelledby="message-modal-title" hidden>
      <div class="modal__dialog modal__dialog--lead">
        <button class="modal__close" type="button" aria-label="Закрыть окно" data-modal-close>&times;</button>
        <div class="modal-lead" data-modal-state="form">
          <section class="modal-lead__content">
            <span class="modal-lead__icon" aria-hidden="true">
              <img src="/new-icons/chat.png" alt="" loading="lazy" decoding="async">
            </span>
            <h2 id="message-modal-title">Написать нам</h2>
            <p class="modal-lead__text">Оставьте почту и сообщение — мы ответим и подскажем по проекту.</p>
            <form class="modal-form modal-form--lead" data-form-kind="message">
              <input type="hidden" name="service" value="Сообщение из футера" autocomplete="off">
              <label class="modal-field">
                <input type="email" name="email" autocomplete="email" placeholder="E-mail *" aria-label="E-mail" required>
              </label>
              <label class="modal-field">
                <textarea name="message" rows="5" placeholder="Ваше сообщение *" aria-label="Сообщение" required></textarea>
              </label>
              <label class="modal-file">
                <input type="file" name="photos" accept="image/*" multiple>
                <span class="modal-file__button">Прикрепить фото</span>
                <span class="modal-file__summary" data-file-summary>Можно прикрепить до 5 фото</span>
              </label>
              <label class="modal-consent">
                <input type="checkbox" name="privacy" required>
                <span>Согласен на <a class="modal-consent__link" href="/consent">обработку персональных данных</a></span>
              </label>
              <button class="modal-submit" type="submit">Отправить сообщение</button>
              <p class="modal-form__status" aria-live="polite"></p>
            </form>
          </section>
          <aside class="modal-lead__visual" aria-hidden="true">
            <img src="/request-house.webp" alt="" loading="lazy" decoding="async">
            <div class="modal-lead__benefits">
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--consult"></span>
                <div>
                  <strong>Ответим на ваши вопросы</strong>
                  <p>Разберем задачу и подскажем следующий шаг</p>
                </div>
              </div>
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--calc"></span>
                <div>
                  <strong>Подготовим рекомендации</strong>
                  <p>Сориентируем по проекту, срокам и материалам</p>
                </div>
              </div>
              <div class="modal-benefit">
                <span class="modal-benefit__icon modal-benefit__icon--clock"></span>
                <div>
                  <strong>Свяжемся в ближайшее время</strong>
                  <p>Ответим на указанную почту или телефон</p>
                </div>
              </div>
              <span class="modal-lead__secure">Данные используются только для обработки обращения</span>
            </div>
          </aside>
        </div>

        <section class="modal-result modal-result--success" data-modal-state="success" hidden>
          <div class="modal-result__mark" aria-hidden="true"></div>
          <h2>Сообщение отправлено!</h2>
          <p>Спасибо! Мы получили ваше сообщение и ответим в ближайшее время.</p>
          <div class="modal-result__card">
            <span class="modal-result__card-icon modal-result__card-icon--phone"></span>
            <div>
              <strong>Что дальше?</strong>
              <p>Менеджер посмотрит обращение и свяжется с вами по указанным контактам.</p>
            </div>
          </div>
          <button class="modal-submit" type="button" data-modal-close>Вернуться на сайт</button>
        </section>

        <section class="modal-result modal-result--error" data-modal-state="error" hidden>
          <div class="modal-result__mark" aria-hidden="true"></div>
          <h2>Не удалось отправить сообщение</h2>
          <p>Что-то пошло не так. Попробуйте отправить сообщение еще раз или свяжитесь с нами другим способом.</p>
          <div class="modal-result__card">
            <span class="modal-result__card-icon modal-result__card-icon--signal"></span>
            <div>
              <strong>Что можно сделать?</strong>
              <p>Проверьте соединение или попробуйте снова через пару минут.</p>
            </div>
          </div>
          <button class="modal-submit" type="button" data-modal-retry>Попробовать снова</button>
          <a class="modal-submit modal-submit--secondary" href="${sitePhoneHref}">Позвонить нам</a>
        </section>
      </div>
    </div>

    <button class="site-chat-button" type="button" aria-label="Открыть чат" data-chat-toggle>
      <span class="site-chat-button__icon" aria-hidden="true">
        <img src="/new-icons/chat.png" alt="" decoding="async">
      </span>
      <span class="site-chat-button__badge" data-chat-badge hidden>0</span>
    </button>
    <section class="site-chat" data-site-chat hidden>
      <div class="site-chat__header">
        <span class="site-chat__avatar" aria-hidden="true">
          <img src="/chat-logo.jpg" alt="" decoding="async">
        </span>
        <div class="site-chat__heading">
          <strong>Чат с Адамант Строй</strong>
          <span><i></i>На связи 24/7</span>
        </div>
        <button class="site-chat__close" type="button" aria-label="Закрыть чат" data-chat-close>
          <span aria-hidden="true">&times;</span>
        </button>
      </div>
      <div class="site-chat__messages" data-chat-messages></div>
      <form class="site-chat__form" data-chat-form enctype="multipart/form-data">
        <div class="site-chat__files" data-chat-files hidden></div>
        <label class="site-chat__consent">
          <input type="checkbox" name="privacy" required data-chat-privacy>
          <span>Согласен на <a href="/consent">обработку персональных данных</a></span>
        </label>
        <div class="site-chat__composer">
          <textarea name="message" rows="1" placeholder="Напишите сообщение"></textarea>
          <label class="site-chat__attach" aria-label="Прикрепить фото" title="Прикрепить фото">
            <input type="file" name="photos" accept="image/*" multiple data-chat-photos>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21.4 10.3 12 19.7a5 5 0 0 1-7.1-7.1l9.8-9.8a3.5 3.5 0 1 1 5 5l-9.9 9.9a2 2 0 0 1-2.8-2.8l8.9-8.9"/>
            </svg>
          </label>
          <button class="site-chat__send" type="submit" aria-label="Отправить сообщение">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14"/>
              <path d="m13 6 6 6-6 6"/>
            </svg>
          </button>
        </div>
      </form>
      <p class="site-chat__status" aria-live="polite" data-chat-status></p>
    </section>

  `;

  document.body.insertAdjacentHTML("beforeend", modalMarkup);
  const estimateModal = document.getElementById("estimate-modal");
  const estimateServiceStorageKey = "adamant-estimate-service";

  const setEstimateService = (value = "") => {
    const serviceInput = estimateModal?.querySelector('input[name="service"]');
    if (serviceInput) {
      serviceInput.value = value;
    }
  };

  const getEstimateServiceFromTrigger = (trigger) => {
    if (!trigger) return "";

    const explicitService = trigger.dataset?.estimateService?.trim();
    if (explicitService) return explicitService;

    const serviceContainer = trigger.closest("[data-estimate-service]");
    const containerService = serviceContainer?.dataset?.estimateService?.trim();
    if (containerService) return containerService;

    const productTitle = trigger
      .closest(".product-detail__content")
      ?.querySelector("[data-product-title]");
    if (productTitle?.textContent?.trim()) {
      return productTitle.textContent.trim();
    }

    const serviceTitle = trigger.closest(".service-card")?.querySelector("h2, h3");
    if (serviceTitle?.textContent?.trim()) {
      return serviceTitle.textContent.trim();
    }

    try {
      const serviceFromUrl = new URLSearchParams(window.location.search).get("service")?.trim();
      if (serviceFromUrl) return serviceFromUrl;

      return window.sessionStorage.getItem(estimateServiceStorageKey)?.trim() || "";
    } catch {
      return "";
    }
  };

  const rememberEstimateService = (trigger) => {
    const serviceContainer = trigger.closest("[data-estimate-service]");
    const service = serviceContainer?.dataset?.estimateService?.trim();
    if (!service) return;

    try {
      window.sessionStorage.setItem(estimateServiceStorageKey, service);
    } catch {
      // The form still works when session storage is unavailable.
    }
  };

  const getPhoneDigits = (value) => value.replace(/\D/g, "");

  const getSubscriberDigits = (value) => {
    const digits = getPhoneDigits(value);
    if (!digits) return "";

    if (digits.startsWith("7") || digits.startsWith("8")) {
      return digits.slice(1, 11);
    }

    return digits.slice(0, 10);
  };

  const formatPhone = (value) => {
    const digits = getPhoneDigits(value);
    if (!digits) return "";

    const phone = getSubscriberDigits(value);
    let result = "+7";

    if (!phone.length) {
      return result;
    }

    if (phone.length > 0) result += ` (${phone.slice(0, 3)}`;
    if (phone.length >= 3) result += ")";
    if (phone.length > 3) result += ` ${phone.slice(3, 6)}`;
    if (phone.length > 6) result += `-${phone.slice(6, 8)}`;
    if (phone.length > 8) result += `-${phone.slice(8, 10)}`;
    return result;
  };

  const bindPhoneMask = (root = document) => {
    root.querySelectorAll('input[type="tel"]').forEach((input) => {
      if (input.dataset.phoneMaskBound === "true") return;
      input.dataset.phoneMaskBound = "true";

      input.addEventListener("keydown", (event) => {
        if (event.key !== "Backspace" && event.key !== "Delete") return;

        const phone = getSubscriberDigits(input.value);
        const selectionStart = input.selectionStart ?? input.value.length;
        const selectionEnd = input.selectionEnd ?? selectionStart;
        const startDigits = getSubscriberDigits(input.value.slice(0, selectionStart)).length;
        const endDigits = getSubscriberDigits(input.value.slice(0, selectionEnd)).length;

        if (!phone.length) {
          event.preventDefault();
          input.value = "";
          return;
        }

        let nextPhone = phone;

        if (selectionStart !== selectionEnd) {
          nextPhone = phone.slice(0, startDigits) + phone.slice(endDigits);
        } else if (event.key === "Backspace") {
          const removeIndex = startDigits - 1;
          if (removeIndex < 0) {
            nextPhone = "";
          } else {
            nextPhone = phone.slice(0, removeIndex) + phone.slice(removeIndex + 1);
          }
        } else {
          const removeIndex = startDigits;
          if (removeIndex >= phone.length) return;
          nextPhone = phone.slice(0, removeIndex) + phone.slice(removeIndex + 1);
        }

        event.preventDefault();
        input.value = nextPhone ? formatPhone(nextPhone) : "";

        requestAnimationFrame(() => {
          const position = input.value.length;
          input.setSelectionRange(position, position);
        });
      });

      input.addEventListener("input", () => {
        if (!getPhoneDigits(input.value)) {
          input.value = "";
          return;
        }

        input.value = formatPhone(input.value);
      });

      input.addEventListener("blur", () => {
        if (!getSubscriberDigits(input.value)) {
          input.value = getPhoneDigits(input.value) ? "+7" : "";
        }
      });
    });
  };

  bindPhoneMask();

  const readFieldValue = (formData, key) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };

  const setStatusMessage = (element, text, isError = false) => {
    if (!element) return;

    element.textContent = text;
    element.style.color = isError ? "#b42318" : "";
  };

  const setModalState = (modal, state = "form") => {
    if (!modal) return;

    modal.dataset.modalState = state;
    modal.querySelectorAll("[data-modal-state]").forEach((element) => {
      element.hidden = element.dataset.modalState !== state;
    });
  };

  const getPrivacyInput = (form) =>
    form?.querySelector('input[type="checkbox"][name="privacy"]');

  const getSubmitButton = (form) => form?.querySelector('[type="submit"]');

  const updateConsentSubmitState = (form) => {
    const privacyInput = getPrivacyInput(form);
    const submitButton = getSubmitButton(form);

    if (!privacyInput || !submitButton || submitButton.dataset.submitting === "true") {
      return;
    }

    submitButton.disabled = !privacyInput.checked;
  };

  const hasPrivacyConsent = (form) => {
    const privacyInput = getPrivacyInput(form);
    return !privacyInput || privacyInput.checked;
  };

  const resetModal = (modal) => {
    if (!modal) return;

    const form = modal.querySelector(".modal-form");
    if (form) form.reset();
    updateConsentSubmitState(form);

    modal.querySelectorAll('input[type="file"]').forEach(updateFileSummary);

    const status = modal.querySelector(".modal-form__status");
    if (status) {
      status.textContent = "";
      status.style.color = "";
    }

    setModalState(modal, "form");
  };

  const focusModalForm = (modal) => {
    const firstInput = modal?.querySelector("input:not([type=\"hidden\"]), textarea, select");
    if (firstInput) firstInput.focus();
  };

  const buildRequestMessageValue = (formData) => {
    const callTime = readFieldValue(formData, "callTime");
    const message = readFieldValue(formData, "message");

    return [
      callTime ? `Удобное время звонка: ${callTime}` : "",
      message,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const getRequestPhotoFiles = (formData) =>
    formData
      .getAll("photos")
      .filter((file) => file instanceof File && file.size > 0);

  const validateRequestPhotoFiles = (files) => {
    if (files.length > 5) {
      return "Можно прикрепить не больше 5 фото.";
    }

    const oversizedFile = files.find((file) => file.size > 8 * 1024 * 1024);
    if (oversizedFile) {
      return `Фото ${oversizedFile.name} больше 8 МБ.`;
    }

    const wrongTypeFile = files.find((file) => !file.type.startsWith("image/"));
    if (wrongTypeFile) {
      return `Файл ${wrongTypeFile.name} не похож на изображение.`;
    }

    return "";
  };

  const getFileSummaryText = (files) => {
    if (!files.length) return "Можно прикрепить до 5 фото";
    if (files.length === 1) return files[0].name;
    return `Выбрано фото: ${files.length}`;
  };

  const updateFileSummary = (input) => {
    const summary = input.closest(".modal-file")?.querySelector("[data-file-summary]");
    if (!summary) return;

    summary.textContent = getFileSummaryText(Array.from(input.files ?? []));
  };

  document.addEventListener("change", (event) => {
    const input = event.target.closest?.('input[type="file"][name="photos"]');
    if (input) updateFileSummary(input);

    const privacyInput = event.target.closest?.('input[type="checkbox"][name="privacy"]');
    if (privacyInput) updateConsentSubmitState(privacyInput.form);
  });

  const submitRequest = async (payload) => {
    const photos = Array.isArray(payload.photos) ? payload.photos : [];

    if (payload.requestType === "estimate" || photos.length) {
      const formPayload = new FormData();

      Object.entries(payload).forEach(([key, value]) => {
        if (key === "photos") return;
        formPayload.append(key, typeof value === "string" ? value : "");
      });

      photos.forEach((file) => {
        formPayload.append("photos", file);
      });

      const response = await fetch("/api/request-with-photos", {
        method: "POST",
        body: formPayload,
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      return response.json();
    }

    const response = await fetch("/api/requests", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
  };

  const countUpElements = Array.from(document.querySelectorAll("[data-count-up]"));

  const parseCountUpValue = (value) => {
    const text = value.trim();
    const match = text.match(/^(\D*?)(\d[\d\s]*)(.*)$/);

    if (!match) {
      return null;
    }

    const [, prefix, rawNumber, suffix] = match;
    const target = Number(rawNumber.replace(/\s/g, ""));

    if (!Number.isFinite(target)) {
      return null;
    }

    return {
      prefix,
      target,
      suffix: suffix.trimStart(),
    };
  };

  const formatCountUpValue = ({ prefix, suffix }, value) => {
    const rounded = Math.round(value);
    const spacer = suffix && !suffix.startsWith("+") ? " " : "";
    return `${prefix}${rounded}${spacer}${suffix}`;
  };

  const animateCountUp = (element) => {
    if (element.dataset.countUpStarted === "true") return;

    const parsed = parseCountUpValue(element.dataset.countUpTarget || element.textContent || "");
    if (!parsed) return;

    element.dataset.countUpStarted = "true";
    element.dataset.countUpTarget = element.dataset.countUpTarget || element.textContent.trim();
    element.textContent = formatCountUpValue(parsed, 0);

    const isOneDay = parsed.target === 1 && /день/i.test(parsed.suffix);
    const duration = parsed.target === 15 ? 2200 : parsed.target <= 20 ? 1200 : 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      if (isOneDay && progress < 1) {
        const randomValue = Math.max(2, Math.floor(Math.random() * 9) + 1);
        element.textContent = formatCountUpValue(parsed, randomValue);
      } else {
        element.textContent = formatCountUpValue(parsed, parsed.target * eased);
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        element.textContent = formatCountUpValue(parsed, parsed.target);
      }
    };

    requestAnimationFrame(tick);
  };

  if (countUpElements.length) {
    if ("IntersectionObserver" in window) {
      const countObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            animateCountUp(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.35 }
      );

      countUpElements.forEach((element) => countObserver.observe(element));
    } else {
      countUpElements.forEach(animateCountUp);
    }
  }

  const staggerRevealSections = Array.from(document.querySelectorAll("[data-stagger-reveal]"));

  if (staggerRevealSections.length) {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    staggerRevealSections.forEach((section) => {
      const items = Array.from(section.querySelectorAll("[data-stagger-item]"));

      items.forEach((item, index) => {
        item.style.setProperty("--stagger-index", String(index));
        item.style.setProperty("--stagger-delay", `${index * 90}ms`);
      });

      const reveal = () => {
        section.classList.add("is-stagger-visible");
        window.setTimeout(() => {
          section.classList.add("is-stagger-done");
        }, 900);
      };

      if (reduceMotion) {
        reveal();
        return;
      }

      section.classList.add("is-stagger-ready");

      if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;

              reveal();
              observer.unobserve(entry.target);
            });
          },
          {
            threshold: 0.18,
            rootMargin: "0px 0px -10% 0px",
          }
        );

        revealObserver.observe(section);
      } else {
        reveal();
      }
    });
  }


  const initSiteMotion = () => {
    if (typeof window.matchMedia !== "function") return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motionSelectors = [
      ".hero__content",
      ".visual-panel",
      ".home-about-stats__visual",
      ".home-about-stats__copy",
      ".home-about-stat",
      ".home-section__head",
      ".home-cycle-card",
      ".home-portfolio-card",
      ".home-faq__item",
      ".review-video-card",
      ".home-review-video-card",
      ".section__intro",
      ".listing-filters",
      ".project-tabs",
      ".blog-card",
      ".services-catalog-head",
      ".services-catalog-card",
      ".services-redesign__reasons > article",
      ".services-redesign__consult",
      ".services-redesign__process > article",
      ".contact-redesign__card",
      ".contact-redesign__list > article",
      ".contact-redesign__map",
      ".contact-redesign__message",
      ".product-hero-card",
      ".product-info-card",
      ".product-related-card",
      ".portfolio-detail__section",
      ".portfolio-detail__photo-grid > button",
      ".service-detail__hero",
      ".service-detail__section",
      ".service-detail__cards > article",
      ".service-detail__steps > article",
      ".service-detail__cta",
      ".faq-item",
    ];
    const skipSelector =
      ".home-project-card, .catalog-project-card, [data-has-night-image='true'], .home-project-preview__grid, .listing-grid--catalog";
    const mediaSelector =
      ".visual-panel, .home-about-stats__visual, .contact-redesign__map, .services-redesign__consult, .product-hero-card, .service-detail__hero";

    const targets = Array.from(
      new Set(motionSelectors.flatMap((selector) => Array.from(document.querySelectorAll(selector))))
    ).filter((element) => element instanceof HTMLElement && !element.closest(skipSelector));

    if (!targets.length) return;

    const reveal = (element) => {
      element.classList.add("is-site-motion-visible");
      window.setTimeout(() => {
        element.classList.add("is-site-motion-done");
      }, 900);
    };

    const isInView = (element) => {
      const rect = element.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

      return rect.top < viewportHeight * 0.94 && rect.bottom > 0;
    };

    targets.forEach((element, index) => {
      element.classList.add("site-motion-item");
      element.style.setProperty("--site-motion-delay", `${(index % 6) * 70}ms`);

      if (element.matches(mediaSelector)) {
        element.classList.add("site-motion-item--media");
      }
    });

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          reveal(entry.target);
          currentObserver.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.16,
      }
    );

    targets.forEach((element) => {
      if (isInView(element)) {
        window.requestAnimationFrame(() => reveal(element));
      } else {
        observer.observe(element);
      }
    });
  };

  const initFaqAccordions = () => {
    const items = Array.from(document.querySelectorAll(".faq-item")).filter(
      (item) => item instanceof HTMLDetailsElement
    );

    if (!items.length) return;

    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) return;

    items.forEach((details) => {
      if (details.dataset.faqAnimated === "true") return;

      const summary = details.querySelector("summary");
      if (!(summary instanceof HTMLElement)) return;

      details.dataset.faqAnimated = "true";

      const finishAnimation = () => {
        const wasClosing = details.classList.contains("is-faq-closing");

        if (wasClosing) {
          details.open = false;
        }

        details.style.height = "";
        details.style.overflow = "";
        details.classList.remove("is-faq-opening", "is-faq-closing");
      };

      details.addEventListener("transitionend", (event) => {
        if (event.target !== details || event.propertyName !== "height") return;

        finishAnimation();
      });

      summary.addEventListener("click", (event) => {
        event.preventDefault();

        const shouldClose = details.open && !details.classList.contains("is-faq-closing");

        details.classList.remove("is-faq-opening", "is-faq-closing");
        details.style.overflow = "hidden";
        details.style.height = `${details.offsetHeight}px`;

        window.requestAnimationFrame(() => {
          if (shouldClose) {
            details.classList.add("is-faq-closing");
            details.style.height = `${summary.offsetHeight}px`;
            return;
          }

          details.open = true;
          details.classList.add("is-faq-opening");
          details.style.height = `${details.scrollHeight}px`;
        });
      });
    });
  };

  initFaqAccordions();

  initSiteMotion();

  const chatRoot = document.querySelector("[data-site-chat]");
  const chatToggle = document.querySelector("[data-chat-toggle]");
  const chatClose = document.querySelector("[data-chat-close]");
  const chatForm = document.querySelector("[data-chat-form]");
  const chatMessages = document.querySelector("[data-chat-messages]");
  const chatStatus = document.querySelector("[data-chat-status]");
  const chatBadge = document.querySelector("[data-chat-badge]");
  const chatTextarea = chatForm?.querySelector("textarea");
  const chatPhotoInput = chatForm?.querySelector("[data-chat-photos]");
  const chatPrivacyInput = chatForm?.querySelector("[data-chat-privacy]");
  const chatFiles = chatForm?.querySelector("[data-chat-files]");
  const chatStorageKey = "adamant-site-chat-session";
  const chatLastSeenKey = "adamant-site-chat-last-seen";
  const chatState = {
    sessionId: "",
    messages: [],
    pollTimer: null,
    pollInterval: 0,
    isOpen: false,
    unreadCount: 0,
  };

  const createLocalId = () =>
    `chat-${Date.now()}-${Math.random().toString(16).slice(2)}`;

  const getChatSessionId = () => {
    try {
      const existing = window.localStorage.getItem(chatStorageKey);
      if (existing) return existing;

      const next =
        typeof window.crypto?.randomUUID === "function"
          ? window.crypto.randomUUID()
          : createLocalId();
      window.localStorage.setItem(chatStorageKey, next);
      return next;
    } catch {
      return createLocalId();
    }
  };

  const getExistingChatSessionId = () => {
    try {
      return window.localStorage.getItem(chatStorageKey) || "";
    } catch {
      return "";
    }
  };

  const getChatLastSeen = () => {
    try {
      const value = window.localStorage.getItem(chatLastSeenKey);
      return value ? Date.parse(value) : Date.now();
    } catch {
      return Date.now();
    }
  };

  const ensureChatLastSeen = () => {
    try {
      if (!window.localStorage.getItem(chatLastSeenKey)) {
        setChatLastSeen();
      }
    } catch {
      // localStorage can be unavailable in private browser modes.
    }
  };

  const setChatLastSeen = (value = new Date().toISOString()) => {
    try {
      window.localStorage.setItem(chatLastSeenKey, value);
    } catch {
      // localStorage can be unavailable in private browser modes.
    }
  };

  const getLatestManagerMessageDate = (messages = []) => {
    const timestamps = messages
      .filter((message) => message.from === "manager")
      .map((message) => Date.parse(message.createdAt || ""))
      .filter((value) => Number.isFinite(value));

    if (!timestamps.length) {
      return null;
    }

    return new Date(Math.max(...timestamps)).toISOString();
  };

  const updateChatBadge = () => {
    if (!chatBadge) return;

    if (chatState.unreadCount > 0 && !chatState.isOpen) {
      chatBadge.textContent = String(Math.min(chatState.unreadCount, 99));
      chatBadge.hidden = false;
    } else {
      chatBadge.hidden = true;
    }
  };

  const markChatSeen = () => {
    chatState.unreadCount = 0;
    setChatLastSeen(getLatestManagerMessageDate(chatState.messages) || new Date().toISOString());
    updateChatBadge();
  };

  const updateUnreadMessages = () => {
    if (chatState.isOpen) {
      markChatSeen();
      return;
    }

    const lastSeen = getChatLastSeen();
    chatState.unreadCount = chatState.messages.filter((message) => {
      if (message.from !== "manager") return false;

      const createdAt = Date.parse(message.createdAt || "");
      return Number.isFinite(createdAt) && createdAt > lastSeen;
    }).length;
    updateChatBadge();
  };

  const setChatStatus = (message = "", isError = false) => {
    if (!chatStatus) return;

    chatStatus.textContent = message;
    chatStatus.classList.toggle("site-chat__status--error", isError);
  };

  const getChatPhotoFiles = () =>
    Array.from(chatPhotoInput?.files ?? []).filter(
      (file) => file instanceof File && file.size > 0
    );

  const getChatFileSummaryText = (files) => {
    if (!files.length) return "";
    if (files.length === 1) return files[0].name;
    return `Выбрано фото: ${files.length}`;
  };

  const updateChatFileSummary = () => {
    if (!chatFiles) return;

    const files = getChatPhotoFiles();
    chatFiles.hidden = !files.length;
    chatFiles.textContent = getChatFileSummaryText(files);
  };

  const formatChatTime = (value) => {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    return date.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const renderChatMessages = (messages = []) => {
    if (!chatMessages) return;

    chatMessages.innerHTML = "";

    if (!messages.length) {
      const empty = document.createElement("p");
      empty.className = "site-chat__empty";
      empty.textContent = "Напишите нам, и мы ответим здесь.";
      chatMessages.append(empty);
      return;
    }

    const day = document.createElement("div");
    day.className = "site-chat__day";
    day.innerHTML = "<span></span><em>Сегодня</em><span></span>";
    chatMessages.append(day);

    messages.forEach((message) => {
      const item = document.createElement("article");
      const fromManager = message.from === "manager";
      item.className = `site-chat__message ${
        fromManager ? "site-chat__message--manager" : "site-chat__message--visitor"
      }`;

      const bubble = document.createElement("div");
      bubble.className = "site-chat__bubble";
      const text = document.createElement("span");
      text.textContent = message.text || "";
      bubble.append(text);

      const attachments = Array.isArray(message.attachments) ? message.attachments : [];
      if (attachments.length) {
        const files = document.createElement("span");
        files.className = "site-chat__attachments";
        files.textContent =
          attachments.length === 1
            ? `Фото: ${attachments[0].name || "изображение"}`
            : `Фото: ${attachments.length}`;
        bubble.append(files);
      }

      const time = document.createElement("time");
      time.dateTime = message.createdAt || "";
      time.textContent = formatChatTime(message.createdAt);

      item.append(bubble, time);
      chatMessages.append(item);
    });

    chatMessages.scrollTop = chatMessages.scrollHeight;
  };

  const fetchChatMessages = async () => {
    if (!chatState.sessionId) return;

    const response = await fetch(
      `/api/chat/messages?sessionId=${encodeURIComponent(chatState.sessionId)}`,
      {
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error(`Chat messages failed with status ${response.status}`);
    }

    const payload = await response.json();
    chatState.messages = Array.isArray(payload.messages) ? payload.messages : [];
    renderChatMessages(chatState.messages);
    updateUnreadMessages();
  };

  const startChatPolling = (interval = 7000) => {
    if (chatState.pollTimer && chatState.pollInterval === interval) return;

    stopChatPolling();
    chatState.pollInterval = interval;

    fetchChatMessages().catch(() => undefined);
    chatState.pollTimer = window.setInterval(() => {
      fetchChatMessages().catch(() => undefined);
    }, interval);
  };

  const stopChatPolling = () => {
    if (!chatState.pollTimer) return;

    window.clearInterval(chatState.pollTimer);
    chatState.pollTimer = null;
    chatState.pollInterval = 0;
  };

  const openChat = () => {
    if (!chatRoot || !chatToggle) return;

    chatState.sessionId = chatState.sessionId || getChatSessionId();
    chatState.isOpen = true;
    chatRoot.hidden = false;
    document.body.classList.add("is-chat-open");
    chatToggle.classList.add("site-chat-button--active");
    markChatSeen();

    requestAnimationFrame(() => {
      chatRoot.classList.add("site-chat--open");
      chatTextarea?.focus();
    });

    startChatPolling(3000);
  };

  const closeChat = () => {
    if (!chatRoot || !chatToggle) return;

    chatState.isOpen = false;
    chatRoot.classList.remove("site-chat--open");
    document.body.classList.remove("is-chat-open");
    chatToggle.classList.remove("site-chat-button--active");
    markChatSeen();

    if (chatState.sessionId) {
      startChatPolling(7000);
    } else {
      stopChatPolling();
    }

    window.setTimeout(() => {
      if (!chatState.isOpen) {
        chatRoot.hidden = true;
      }
    }, 180);
  };

  chatToggle?.addEventListener("click", () => {
    if (chatState.isOpen) {
      closeChat();
    } else {
      openChat();
    }
  });

  chatClose?.addEventListener("click", closeChat);
  chatPhotoInput?.addEventListener("change", updateChatFileSummary);

  chatTextarea?.addEventListener("keydown", (event) => {
    if (
      event.key !== "Enter" ||
      event.shiftKey ||
      event.ctrlKey ||
      event.altKey ||
      event.metaKey ||
      event.isComposing
    ) {
      return;
    }

    event.preventDefault();

    if (typeof chatForm?.requestSubmit === "function") {
      chatForm.requestSubmit();
      return;
    }

    chatForm?.dispatchEvent(
      new Event("submit", {
        bubbles: true,
        cancelable: true,
      })
    );
  });

  chatForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const text = chatTextarea?.value.trim() ?? "";
    const photoFiles = getChatPhotoFiles();
    const photoError = photoFiles.length ? validateRequestPhotoFiles(photoFiles) : "";

    if (!text && !photoFiles.length) return;

    if (chatPrivacyInput && !chatPrivacyInput.checked) {
      setChatStatus("Подтвердите согласие на обработку персональных данных.", true);
      return;
    }

    if (photoError) {
      setChatStatus(photoError, true);
      return;
    }

    chatState.sessionId = chatState.sessionId || getChatSessionId();
    setChatStatus("Отправляем...");

    const attachments = photoFiles.map((file) => ({
      type: "photo",
      name: file.name,
      size: file.size,
    }));
    const displayText = text || (attachments.length ? `Прикреплено фото: ${attachments.length}` : "");

    const optimisticMessage = {
      id: createLocalId(),
      sessionId: chatState.sessionId,
      from: "visitor",
      text: displayText,
      createdAt: new Date().toISOString(),
      page: window.location.pathname,
      attachments,
    };
    chatState.messages = [...chatState.messages, optimisticMessage];
    renderChatMessages(chatState.messages);
    if (chatTextarea) chatTextarea.value = "";
    if (chatPhotoInput) chatPhotoInput.value = "";
    updateChatFileSummary();

    try {
      const formData = new FormData();
      formData.append("sessionId", chatState.sessionId);
      formData.append("text", text);
      formData.append("page", window.location.pathname);
      photoFiles.forEach((file) => {
        formData.append("photos", file);
      });

      const response = await fetch("/api/chat/send", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let errorText = "";
        try {
          const errorPayload = await response.json();
          errorText = errorPayload?.error || "";
        } catch {
          errorText = "";
        }

        throw new Error(errorText || `Chat send failed with status ${response.status}`);
      }

      const payload = await response.json();
      chatState.messages = Array.isArray(payload.messages)
        ? payload.messages
        : chatState.messages;
      renderChatMessages(chatState.messages);
      markChatSeen();
      setChatStatus(
        payload.deliveredToTelegram
          ? ""
          : "Сообщение сохранено, но Telegram пока недоступен.",
        !payload.deliveredToTelegram
      );
    } catch (error) {
      setChatStatus(
        error instanceof Error && error.message
          ? error.message
          : "Не удалось отправить сообщение. Попробуйте еще раз.",
        true
      );
    }
  });

  chatState.sessionId = getExistingChatSessionId();
  ensureChatLastSeen();
  updateChatBadge();
  if (chatState.sessionId) {
    startChatPolling(7000);
  }

  const productData = {
    modern: {
      title: "Современный дом",
      description:
        'Спроектируем и построим современный загородный дом в Санкт-Петербурге и Ленинградской области под ключ и в срок. <span>Начните с бесплатного расчета сметы за 1 день.</span>',
      tags: ["Современный", "Загородный дом", "Под ключ", "Скидки"],
    },
    terrace: {
      title: "Дом с террасой",
      description:
        'Продуманный проект для жизни за городом: просторная гостиная, панорамное остекление и удобная зона отдыха. <span>Начните с бесплатного расчета сметы за 1 день.</span>',
      tags: ["Терраса", "Панорамные окна", "Под ключ", "Смета за 1 день"],
    },
    onefloor: {
      title: "Одноэтажный дом",
      description:
        'Комфортный одноэтажный проект с понятной планировкой, инженерными решениями и точной сметой до начала работ. <span>Подготовим расчет за 1 день.</span>',
      tags: ["Одноэтажный", "Семейный дом", "Инженерия", "Под ключ"],
    },
    classic: {
      title: "Классический дом",
      description:
        'Сдержанная архитектура, надежные материалы и функциональная планировка для постоянного проживания круглый год. <span>Рассчитаем стоимость под ваш участок.</span>',
      tags: ["Классический", "Для семьи", "Теплый контур", "Сроки"],
    },
    timber: {
      title: "Дом из бруса",
      description:
        'Построим теплый деревянный дом для постоянного проживания и отдыха с точным расчетом материалов, сроков и бюджета. <span>Начните с бесплатной сметы за 1 день.</span>',
      tags: ["Деревянный дом", "Брус", "Под ключ", "Теплый контур"],
    },
    gasbeton: {
      title: "Дом из газобетона",
      description:
        'Построим надежный каменный дом с продуманной планировкой, инженерией и отделкой. <span>Подготовим расчет под ваш участок.</span>',
      tags: ["Газобетон", "Каменный дом", "Инженерия", "Под ключ"],
    },
    frame: {
      title: "Каркасный дом",
      description:
        'Возведем энергоэффективный каркасный дом с быстрыми сроками строительства и контролем качества узлов. <span>Смета будет готова за 1 день.</span>',
      tags: ["Каркасный дом", "Быстрый монтаж", "Энергоэффективность", "Скидки"],
    },
    commercial: {
      title: "Отделка коммерческого помещения",
      description:
        'Выполним комплексную отделку офисов, торговых и рабочих пространств под требования бизнеса и эксплуатации. <span>Рассчитаем работы и материалы.</span>',
      tags: ["Коммерция", "Отделка", "Сроки", "Контроль работ"],
    },
    renovation: {
      title: "Ремонт квартир",
      description:
        'Сделаем ремонт квартиры с прозрачной сметой, подбором материалов и ежедневным контролем выполнения работ. <span>Начните с расчета стоимости.</span>',
      tags: ["Ремонт", "Материалы", "Смета", "Под ключ"],
    },
  };

  const productPage = document.querySelector("[data-product-page]");
  if (productPage && productPage.dataset.cmsProduct !== "true") {
    const params = new URLSearchParams(window.location.search);
    const key = params.get("item") || "modern";
    const source = params.get("source") || "catalog";
    const product = productData[key] || productData.modern;
    const title = productPage.querySelector("[data-product-title]");
    const description = productPage.querySelector("[data-product-description]");
    const tags = productPage.querySelector("[data-product-tags]");
    const backLink = productPage.querySelector(".product-detail__back");
    const backTargets = {
      services: { href: "/services", text: "← Назад к услугам" },
      portfolio: { href: "/portfolio", text: "← Назад к портфолио" },
      catalog: { href: "/catalog", text: "← Назад к каталогу" },
    };
    const backTarget = backTargets[source] || backTargets.catalog;

    document.title = `${product.title} | Адамант`;
    if (title) title.textContent = product.title;
    if (description) description.innerHTML = product.description;
    if (tags) {
      tags.innerHTML = product.tags.map((tag) => `<span>${tag}</span>`).join("");
    }
    if (backLink) {
      backLink.href = backTarget.href;
      backLink.textContent = backTarget.text;
    }

    document.querySelectorAll(".nav__link--active").forEach((link) => {
      link.classList.remove("nav__link--active");
    });

    const activeNav = document.querySelector(`.nav__link[href="${backTarget.href}"]`);
    if (activeNav) activeNav.classList.add("nav__link--active");
  }

  const mobileMenuButtons = Array.from(document.querySelectorAll(".mobile-menu-toggle"));
  let mobileNavScrollY = 0;
  let isMobileNavScrollLocked = false;

  const lockMobileNavScroll = () => {
    if (isMobileNavScrollLocked) return;
    mobileNavScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    document.body.style.position = "fixed";
    document.body.style.top = `-${mobileNavScrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    isMobileNavScrollLocked = true;
  };

  const unlockMobileNavScroll = () => {
    if (!isMobileNavScrollLocked) return;
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    window.scrollTo(0, mobileNavScrollY);
    isMobileNavScrollLocked = false;
  };

  const closeMobileNav = () => {
    const wasOpen = document.body.classList.contains("mobile-nav-open");
    document.body.classList.remove("mobile-nav-open");
    if (wasOpen) unlockMobileNavScroll();
    mobileMenuButtons.forEach((button) => {
      button.setAttribute("aria-expanded", "false");
    });
    document.querySelectorAll(".nav__item--submenu-open").forEach((item) => {
      item.classList.remove("nav__item--submenu-open");
      item
        .querySelector("[data-nav-submenu-toggle]")
        ?.setAttribute("aria-expanded", "false");
    });
  };

  mobileMenuButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (document.body.classList.contains("mobile-nav-open")) {
        closeMobileNav();
        return;
      }

      document.body.classList.add("mobile-nav-open");
      lockMobileNavScroll();
      mobileMenuButtons.forEach((menuButton) => {
        menuButton.setAttribute("aria-expanded", "true");
      });
    });
  });

  document.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener(
    "click",
    (event) => {
      const button = event.target.closest("[data-nav-submenu-toggle]");
      if (!button) return;

      const item = button.closest(".nav__item");
      if (!item) return;

      event.preventDefault();
      event.stopPropagation();

      const isOpen = item.classList.toggle("nav__item--submenu-open");
      button.setAttribute("aria-expanded", String(isOpen));
    },
    true,
  );

  document.querySelectorAll(".nav__dropdown a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("click", (event) => {
    if (!document.body.classList.contains("mobile-nav-open")) return;
    if (event.target.closest(".header")) return;
    closeMobileNav();
  });

  const initDesktopProjectsDropdown = () => {
    const desktopMedia = window.matchMedia("(min-width: 768px)");

    document.querySelectorAll(".header").forEach((header) => {
      const trigger = header.querySelector(".nav__item--catalog");
      const dropdown = header.querySelector(".header-projects-dropdown");
      if (!trigger || !dropdown) return;

      let closeTimer = 0;

      const cancelClose = () => {
        if (!closeTimer) return;
        window.clearTimeout(closeTimer);
        closeTimer = 0;
      };

      const openDropdown = () => {
        if (!desktopMedia.matches) return;
        cancelClose();
        header.classList.add("is-projects-dropdown-open");
      };

      const scheduleClose = () => {
        cancelClose();
        closeTimer = window.setTimeout(() => {
          header.classList.remove("is-projects-dropdown-open");
          closeTimer = 0;
        }, 220);
      };

      trigger.addEventListener("pointerenter", openDropdown);
      trigger.addEventListener("pointermove", openDropdown);
      trigger.addEventListener("pointerleave", scheduleClose);
      dropdown.addEventListener("pointerenter", openDropdown);
      dropdown.addEventListener("pointermove", openDropdown);
      dropdown.addEventListener("pointerleave", scheduleClose);
      dropdown.addEventListener("focusin", openDropdown);
      dropdown.addEventListener("focusout", scheduleClose);

      document.addEventListener(
        "pointermove",
        (event) => {
          if (!desktopMedia.matches || !header.classList.contains("is-projects-dropdown-open")) {
            return;
          }

          const triggerRect = trigger.getBoundingClientRect();
          const dropdownRect = dropdown.getBoundingClientRect();
          const isInside = [triggerRect, dropdownRect].some(
            (rect) =>
              event.clientX >= rect.left &&
              event.clientX <= rect.right &&
              event.clientY >= rect.top &&
              event.clientY <= rect.bottom
          );

          if (isInside) {
            cancelClose();
          } else if (!closeTimer) {
            scheduleClose();
          }
        },
        { passive: true }
      );

      desktopMedia.addEventListener("change", () => {
        cancelClose();
        header.classList.remove("is-projects-dropdown-open");
      });
    });
  };

  initDesktopProjectsDropdown();

  const initMobileHeaderAutoHide = () => {
    const header = document.querySelector(".header");
    if (!header || typeof window.matchMedia !== "function") return;

    const mobileMedia = window.matchMedia("(max-width: 767px)");
    const hideAfter = 120;
    const minDelta = 8;
    let lastScrollY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    let ticking = false;

    const showHeader = () => {
      document.body.classList.remove("mobile-header-hidden");
    };

    const hideHeader = () => {
      document.body.classList.add("mobile-header-hidden");
    };

    const shouldKeepVisible = (scrollY) =>
      !mobileMedia.matches ||
      scrollY <= hideAfter ||
      document.body.classList.contains("mobile-nav-open") ||
      document.body.classList.contains("is-modal-open");

    const syncHeader = () => {
      ticking = false;
      const currentScrollY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);

      if (shouldKeepVisible(currentScrollY)) {
        showHeader();
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY > lastScrollY + minDelta) {
        hideHeader();
      } else if (currentScrollY < lastScrollY - minDelta) {
        showHeader();
      }

      lastScrollY = currentScrollY;
    };

    const requestSync = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(syncHeader);
    };

    const resetState = () => {
      lastScrollY = Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
      if (!mobileMedia.matches) showHeader();
      requestSync();
    };

    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", resetState, { passive: true });

    if (typeof mobileMedia.addEventListener === "function") {
      mobileMedia.addEventListener("change", resetState);
    } else if (typeof mobileMedia.addListener === "function") {
      mobileMedia.addListener(resetState);
    }

    document.addEventListener(
      "click",
      (event) => {
        const target = event.target;
        if (
          target instanceof Element &&
          target.closest(".mobile-menu-toggle, .phone, .js-open-callback")
        ) {
          showHeader();
        }
      },
      true
    );

    syncHeader();
  };

  initMobileHeaderAutoHide();

  const heroVisual = document.querySelector(".hero-visual");
  if (heroVisual) {
    const hero = heroVisual.closest(".hero");
    let heroVisualFrame = 0;

    const isHeroAtTop = () => {
      if (!hero) return window.scrollY < 160;

      const rect = hero.getBoundingClientRect();
      return rect.top > -Math.min(180, window.innerHeight * 0.22);
    };

    const updateHeroVisual = () => {
      heroVisual.classList.toggle("is-light-on", isHeroAtTop());
    };

    const requestHeroVisualUpdate = () => {
      if (heroVisualFrame) return;

      heroVisualFrame = window.requestAnimationFrame(() => {
        heroVisualFrame = 0;
        updateHeroVisual();
      });
    };

    updateHeroVisual();
    window.addEventListener("scroll", requestHeroVisualUpdate, { passive: true });
    window.addEventListener("resize", requestHeroVisualUpdate);
  }

  document.querySelectorAll(".project-tabs").forEach((tabs) => {
    const section = tabs.closest(".section");
    const cards = Array.from(section?.querySelectorAll("[data-category]") || []);
    if (!cards.length) return;

    tabs.addEventListener("click", (event) => {
      const button = event.target.closest(".project-tabs__button");
      if (!button) return;

      const filter = button.dataset.filter || "all";

      tabs.querySelectorAll(".project-tabs__button").forEach((tab) => {
        const isActive = tab === button;
        tab.classList.toggle("project-tabs__button--active", isActive);
        tab.setAttribute("aria-pressed", String(isActive));
      });

      cards.forEach((card) => {
        const shouldShow = filter === "all" || card.dataset.category === filter;
        card.hidden = !shouldShow;
      });
    });
  });

  document.querySelectorAll("[data-listing-filters]").forEach((filters) => {
    const filterKey = filters.dataset.listingFilters;
    const section = filters.closest(".section") || document;
    const scope =
      section.querySelector(`[data-filter-scope="${filterKey}"]`) ||
      section.querySelector("[data-filter-scope]");
    const cards = Array.from(scope?.querySelectorAll(".listing-card") || []);
    const emptyState =
      section.querySelector(`[data-listing-empty="${filterKey}"]`) ||
      section.querySelector("[data-listing-empty]");
    const sortControl = section.querySelector(`[data-listing-sort="${filterKey}"]`);

    if (!scope || !cards.length) return;

    cards.forEach((card, index) => {
      card.dataset.listingOrder = String(index);
    });

    const formatRangePrice = (value) => {
      const parsed = Number(value);
      if (!Number.isFinite(parsed)) return "";
      const millions = parsed / 1000000;
      const label = Number.isInteger(millions)
        ? String(millions)
        : millions.toFixed(1).replace(".", ",");

      return `${label} млн ₽`;
    };

    const updateListingRanges = () => {
      filters.querySelectorAll("[data-listing-range]").forEach((range) => {
        const minInput = range.querySelector("[data-listing-range-min]");
        const maxInput = range.querySelector("[data-listing-range-max]");
        const output = range.querySelector("[data-range-output]");

        if (!minInput || !maxInput) return;

        const minLimit = Number(minInput.min);
        const maxLimit = Number(minInput.max);
        let minValue = Number(minInput.value);
        let maxValue = Number(maxInput.value);

        if (minValue > maxValue) {
          if (document.activeElement === minInput) {
            maxValue = minValue;
            maxInput.value = String(maxValue);
          } else {
            minValue = maxValue;
            minInput.value = String(minValue);
          }
        }

        const rangeSize = Math.max(1, maxLimit - minLimit);
        const from = ((minValue - minLimit) / rangeSize) * 100;
        const to = ((maxValue - minLimit) / rangeSize) * 100;

        range.style.setProperty("--range-from", `${Math.max(0, Math.min(100, from))}%`);
        range.style.setProperty("--range-to", `${Math.max(0, Math.min(100, to))}%`);

        if (output) {
          output.textContent = `${formatRangePrice(minValue)} - ${formatRangePrice(maxValue)}`;
        }
      });
    };

    const applyListingFilters = () => {
      updateListingRanges();

      const categoryFromQuery = new URLSearchParams(window.location.search)
        .get("category")
        ?.trim()
        .toLowerCase();
      const categoryFromPath = window.location.pathname
        .match(/^\/catalog\/category\/([^/]+)/)?.[1]
        ?.trim()
        .toLowerCase();
      const categoryFromUrl = categoryFromQuery || categoryFromPath;
      document.querySelectorAll("[data-catalog-category-pill]").forEach((pill) => {
        const value = (pill.dataset.catalogCategoryPill || "").toLowerCase();
        const isActive = value === "all" ? !categoryFromUrl : value === categoryFromUrl;
        pill.classList.toggle("is-active", isActive);
        pill.setAttribute("aria-current", isActive ? "page" : "false");
      });
      const query = (
        filters.querySelector("[data-listing-search]")?.value || ""
      )
        .trim()
        .toLowerCase();
      const controls = Array.from(filters.querySelectorAll("[data-listing-filter]"));
      const priceMinControl = filters.querySelector("[data-listing-range-min='price']");
      const priceMaxControl = filters.querySelector("[data-listing-range-max='price']");
      const priceMin = Number(priceMinControl?.value || priceMinControl?.min || 0);
      const priceMax = Number(priceMaxControl?.value || priceMaxControl?.max || Number.MAX_SAFE_INTEGER);
      let visibleCount = 0;

      cards.forEach((card) => {
        const matchesControls = controls.every((control) => {
          const key = control.dataset.listingFilter;
          const value = control.value;

          if (!key || !value || value === "all") return true;

          return (card.dataset[key] || "") === value;
        });
        const cardPrice = Number(card.dataset.price || 0);
        const matchesPrice =
          !Number.isFinite(cardPrice) ||
          !cardPrice ||
          (cardPrice >= priceMin && cardPrice <= priceMax);
        const matchesSearch = !query || (card.dataset.search || "").includes(query);
        const matchesCategory =
          !categoryFromUrl || (card.dataset.category || "").toLowerCase() === categoryFromUrl;
        const isVisible = matchesControls && matchesPrice && matchesSearch && matchesCategory;

        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      const sortValue = sortControl?.value || "popular";
      const sortedCards = [...cards].sort((left, right) => {
        const leftPrice = Number(left.dataset.price || 0);
        const rightPrice = Number(right.dataset.price || 0);
        const leftArea = Number(
          (left.dataset.areaValue || "").replace(/[^0-9.,]/g, "").replace(",", "."),
        );
        const rightArea = Number(
          (right.dataset.areaValue || "").replace(/[^0-9.,]/g, "").replace(",", "."),
        );

        if (sortValue === "price-asc") {
          return (
            (leftPrice || Number.MAX_SAFE_INTEGER) -
            (rightPrice || Number.MAX_SAFE_INTEGER)
          );
        }
        if (sortValue === "price-desc") return rightPrice - leftPrice;
        if (sortValue === "area-desc") return rightArea - leftArea;
        return Number(left.dataset.listingOrder || 0) - Number(right.dataset.listingOrder || 0);
      });

      sortedCards.forEach((card) => scope.appendChild(card));

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }
    };

    filters.addEventListener("input", applyListingFilters);
    filters.addEventListener("change", applyListingFilters);
    sortControl?.addEventListener("change", applyListingFilters);
    filters.addEventListener("submit", (event) => event.preventDefault());
    applyListingFilters();
  });

  document.querySelectorAll("[data-mortgage-calculator]").forEach((calculator) => {
    const priceInput = calculator.querySelector("[data-mortgage-price]");
    const downInput = calculator.querySelector("[data-mortgage-down]");
    const rateInput = calculator.querySelector("[data-mortgage-rate]");
    const yearsInput = calculator.querySelector("[data-mortgage-years]");
    const monthlyOutput = calculator.querySelector("[data-mortgage-monthly]");
    const loanOutput = calculator.querySelector("[data-mortgage-loan]");
    const downOutput = calculator.querySelector("[data-mortgage-down-output]");
    const totalOutput = calculator.querySelector("[data-mortgage-total]");
    const overpaymentOutput = calculator.querySelector("[data-mortgage-overpayment]");
    const taxOutput = calculator.querySelector("[data-mortgage-tax]");
    const money = new Intl.NumberFormat("ru-RU", {
      maximumFractionDigits: 0,
      style: "currency",
      currency: "RUB",
    });

    const updateMortgageCalculator = () => {
      const price = Math.max(0, Number(priceInput?.value || 0));
      const down = Math.min(price, Math.max(0, Number(downInput?.value || 0)));
      const rate = Math.max(0, Number(rateInput?.value || 0));
      const years = Math.max(1, Number(yearsInput?.value || 1));
      const loan = Math.max(0, price - down);
      const months = years * 12;
      const monthlyRate = rate / 100 / 12;
      const monthly =
        monthlyRate > 0
          ? loan * (monthlyRate / (1 - Math.pow(1 + monthlyRate, -months)))
          : loan / months;
      const total = Math.max(0, monthly * months);
      const overpayment = Math.max(0, total - loan);
      const taxDeduction =
        Math.min(price, 2000000) * 0.13 +
        Math.min(overpayment, 3000000) * 0.13;

      if (downInput && Number(downInput.value) !== down) downInput.value = String(down);
      if (monthlyOutput) monthlyOutput.textContent = money.format(Math.round(monthly || 0));
      if (loanOutput) loanOutput.textContent = money.format(Math.round(loan));
      if (downOutput) downOutput.textContent = money.format(Math.round(down));
      if (totalOutput) totalOutput.textContent = money.format(Math.round(total));
      if (overpaymentOutput) overpaymentOutput.textContent = money.format(Math.round(overpayment));
      if (taxOutput) taxOutput.textContent = money.format(Math.round(taxDeduction));
    };

    [priceInput, downInput, rateInput, yearsInput].forEach((input) => {
      input?.addEventListener("input", updateMortgageCalculator);
      input?.addEventListener("change", updateMortgageCalculator);
    });

    updateMortgageCalculator();
  });

  document.querySelectorAll("[data-catalog-mobile-tools]").forEach((tools) => {
    const key = tools.querySelector("[data-mobile-listing-search]")?.dataset.mobileListingSearch || "catalog";
    const filters = document.querySelector(`[data-listing-filters="${key}"]`);
    const mobileSearch = tools.querySelector("[data-mobile-listing-search]");
    const desktopSearch = filters?.querySelector("[data-listing-search]");
    const toggle = tools.querySelector("[data-mobile-filters-toggle]");

    if (mobileSearch && desktopSearch) {
      mobileSearch.addEventListener("input", () => {
        desktopSearch.value = mobileSearch.value;
        desktopSearch.dispatchEvent(new Event("input", { bubbles: true }));
      });

      desktopSearch.addEventListener("input", () => {
        if (mobileSearch.value !== desktopSearch.value) {
          mobileSearch.value = desktopSearch.value;
        }
      });
    }

    toggle?.addEventListener("click", () => {
      const isOpen = document.body.classList.toggle("catalog-mobile-filters-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  });

  document.querySelectorAll(".js-wheel-slider").forEach((slider) => {
    let animationFrame = 0;
    let targetScrollLeft = slider.scrollLeft;

    const hasHorizontalOverflow = () => slider.scrollWidth > slider.clientWidth + 2;

    const getMaxScroll = () => Math.max(0, slider.scrollWidth - slider.clientWidth);

    const clampScroll = (value) => Math.min(Math.max(value, 0), getMaxScroll());

    const canMove = (delta) => {
      if (!hasHorizontalOverflow()) return false;

      const maxScroll = getMaxScroll();
      const current = slider.scrollLeft;

      return delta > 0 ? current < maxScroll - 2 : current > 2;
    };

    const animateSlider = () => {
      const distance = targetScrollLeft - slider.scrollLeft;

      if (Math.abs(distance) < 0.7) {
        slider.scrollLeft = targetScrollLeft;
        animationFrame = 0;
        return;
      }

      slider.scrollLeft += distance * 0.18;
      animationFrame = window.requestAnimationFrame(animateSlider);
    };

    const scheduleAnimation = () => {
      if (animationFrame) return;

      if (typeof window.requestAnimationFrame === "function") {
        animationFrame = window.requestAnimationFrame(animateSlider);
        return;
      }

      slider.scrollLeft = targetScrollLeft;
    };

    const scrollSliderToTarget = () => {
      if (
        animationFrame &&
        typeof window.cancelAnimationFrame === "function"
      ) {
        window.cancelAnimationFrame(animationFrame);
      }

      animationFrame = 0;

      if (typeof slider.scrollTo === "function") {
        try {
          slider.scrollTo({ left: targetScrollLeft, behavior: "smooth" });
          return;
        } catch {
          slider.scrollLeft = targetScrollLeft;
          return;
        }
      }

      slider.scrollLeft = targetScrollLeft;
    };

    slider.addEventListener(
      "wheel",
      (event) => {
        const horizontalDelta = event.deltaX;
        const isHorizontalGesture =
          Math.abs(horizontalDelta) > 4 &&
          Math.abs(horizontalDelta) > Math.abs(event.deltaY) * 1.15;

        if (!isHorizontalGesture || !canMove(horizontalDelta)) {
          return;
        }

        event.preventDefault();
        targetScrollLeft = clampScroll(slider.scrollLeft + horizontalDelta * 0.9);
        scheduleAnimation();
      },
      { passive: false }
    );

    const sliderRoot = slider.closest("[data-home-services-carousel]");
    const prevButton = sliderRoot?.querySelector("[data-slider-prev]");
    const nextButton = sliderRoot?.querySelector("[data-slider-next]");

    const getSlideStep = () => {
      const firstCard = slider.querySelector(".home-card, .home-project-card:not([hidden]), .home-cycle-card, .home-portfolio-card:not([hidden]), .review-video-card, .home-review-video-card, .about-redesign__team article");
      if (!firstCard) return Math.max(260, slider.clientWidth * 0.78);

      const gap = parseFloat(window.getComputedStyle(slider).columnGap || "0") || 0;
      return firstCard.getBoundingClientRect().width + gap;
    };

    const updateArrowState = () => {
      if (!prevButton || !nextButton) return;

      const maxScroll = getMaxScroll();
      prevButton.disabled = slider.scrollLeft <= 2;
      nextButton.disabled = slider.scrollLeft >= maxScroll - 2;
    };

    const moveByStep = (direction) => {
      targetScrollLeft = clampScroll(slider.scrollLeft + getSlideStep() * direction);
      scrollSliderToTarget();

      window.setTimeout(updateArrowState, 260);
    };

    prevButton?.addEventListener("click", () => moveByStep(-1));
    nextButton?.addEventListener("click", () => moveByStep(1));
    slider.addEventListener("scroll", updateArrowState, { passive: true });
    window.addEventListener("resize", updateArrowState);
    updateArrowState();
  });

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const button = target.closest("[data-slider-prev], [data-slider-next]");
      if (!button || button.hasAttribute("disabled")) return;

      const sliderRoot = button.closest("[data-home-services-carousel]");
      const slider = sliderRoot?.querySelector(".js-wheel-slider");
      if (!slider) return;

      const maxScroll = Math.max(0, slider.scrollWidth - slider.clientWidth);
      if (maxScroll <= 2) return;

      const firstCard = slider.querySelector(".home-card, .home-project-card:not([hidden]), .home-cycle-card, .home-portfolio-card:not([hidden]), .review-video-card, .home-review-video-card, .about-redesign__team article");
      const gap = parseFloat(window.getComputedStyle(slider).columnGap || "0") || 0;
      const step = firstCard
        ? firstCard.getBoundingClientRect().width + gap
        : Math.max(260, slider.clientWidth * 0.78);
      const direction = button.matches("[data-slider-prev]") ? -1 : 1;
      const nextScrollLeft = Math.min(
        Math.max(slider.scrollLeft + step * direction, 0),
        maxScroll
      );
      const prevButton = sliderRoot.querySelector("[data-slider-prev]");
      const nextButton = sliderRoot.querySelector("[data-slider-next]");
      const updateButtons = () => {
        if (prevButton) prevButton.disabled = slider.scrollLeft <= 2;
        if (nextButton) nextButton.disabled = slider.scrollLeft >= maxScroll - 2;
      };

      event.preventDefault();
      event.stopPropagation();

      if (typeof slider.scrollTo === "function") {
        try {
          slider.scrollTo({ left: nextScrollLeft, behavior: "smooth" });
        } catch {
          slider.scrollLeft = nextScrollLeft;
        }
      } else {
        slider.scrollLeft = nextScrollLeft;
      }

      window.setTimeout(updateButtons, 280);
    },
    true
  );

  const modals = Array.from(document.querySelectorAll(".modal"));
  let activeModal = null;
  let previousFocus = null;
  let backdropPointerDownModal = null;

  const getFocusable = (modal) =>
    Array.from(
      modal.querySelectorAll(
        'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((element) => !element.disabled && element.offsetParent !== null);

  const openModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;

    previousFocus = document.activeElement;
    activeModal = modal;
    resetModal(modal);
    modal.hidden = false;
    document.body.classList.add("is-modal-open");

    requestAnimationFrame(() => {
      modal.classList.add("modal--open");
      focusModalForm(modal);
    });
  };

  const openEstimateModal = (trigger) => {
    openModal("estimate-modal");
    setEstimateService(getEstimateServiceFromTrigger(trigger));
  };

  const openCallbackModal = () => {
    openModal("callback-modal");
  };

  const openMessageModal = () => {
    openModal("message-modal");
  };

  const closeModal = () => {
    if (!activeModal) return;

    activeModal.classList.remove("modal--open");
    activeModal.hidden = true;
    document.body.classList.remove("is-modal-open");

    const status = activeModal.querySelector(".modal-form__status");
    if (status) status.textContent = "";

    resetModal(activeModal);

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }

    activeModal = null;
    previousFocus = null;
  };

  document.addEventListener("click", (event) => {
    const serviceLink = event.target.closest("[data-estimate-service-link]");
    if (serviceLink) {
      rememberEstimateService(serviceLink);
    }

    const messageTrigger = event.target.closest(".js-open-message");
    if (messageTrigger) {
      event.preventDefault();
      openMessageModal();
      return;
    }

    const callbackTrigger = event.target.closest(".js-open-callback");
    if (callbackTrigger) {
      event.preventDefault();
      openCallbackModal();
      return;
    }

    const estimateTrigger = event.target.closest(".js-open-estimate");
    if (estimateTrigger) {
      event.preventDefault();
      openEstimateModal(estimateTrigger);
      return;
    }

    const phoneTrigger = event.target.closest(".phone");
    if (phoneTrigger) {
      event.preventDefault();
      openCallbackModal();
      return;
    }

    const retryTrigger = event.target.closest("[data-modal-retry]");
    if (retryTrigger) {
      event.preventDefault();
      const modal = retryTrigger.closest(".modal");
      setModalState(modal, "form");
      requestAnimationFrame(() => focusModalForm(modal));
      return;
    }

    if (event.target.closest("[data-modal-close]")) {
      closeModal();
      return;
    }

    const linkedCard = event.target.closest?.("[data-card-link]");
    if (linkedCard && !event.target.closest("a, button")) {
      rememberEstimateService(linkedCard);
      window.location.href = linkedCard.dataset.cardLink;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("mobile-nav-open")) {
      closeMobileNav();
      return;
    }

    const linkedCard = event.target.closest?.("[data-card-link]");
    if (
      linkedCard &&
      !activeModal &&
      (event.key === "Enter" || event.key === " ")
    ) {
      event.preventDefault();
      rememberEstimateService(linkedCard);
      window.location.href = linkedCard.dataset.cardLink;
      return;
    }

    if (!activeModal) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = getFocusable(activeModal);
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  modals.forEach((modal) => {
    modal.addEventListener("pointerdown", (event) => {
      backdropPointerDownModal = event.target === modal ? modal : null;
    });

    modal.addEventListener("pointerup", (event) => {
      if (event.target === modal && backdropPointerDownModal === modal) {
        closeModal();
      }

      backdropPointerDownModal = null;
    });

    modal.addEventListener("pointercancel", () => {
      backdropPointerDownModal = null;
    });

    const form = modal.querySelector(".modal-form");
    if (!form) return;

    updateConsentSubmitState(form);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const status = form.querySelector(".modal-form__status");
      const submitButton = form.querySelector('[type="submit"]');
      const formData = new FormData(form);
      const formKind = form.dataset.formKind;
      const requestType =
        formKind === "callback" ? "callback" : formKind === "message" ? "message" : "estimate";
      const usesResultState =
        modal.id === "estimate-modal" || modal.id === "callback-modal" || modal.id === "message-modal";
      const photoFiles = getRequestPhotoFiles(formData);
      const photoError = photoFiles.length ? validateRequestPhotoFiles(photoFiles) : "";

      if (!hasPrivacyConsent(form)) {
        setStatusMessage(status, "Подтвердите согласие на обработку персональных данных.", true);
        updateConsentSubmitState(form);
        return;
      }

      if (photoError) {
        setStatusMessage(status, photoError, true);
        return;
      }

      if (submitButton) {
        submitButton.dataset.submitting = "true";
        submitButton.disabled = true;
      }
      setStatusMessage(status, "Отправляем...");

      try {
        await submitRequest({
          requestType,
          name: readFieldValue(formData, "name"),
          phone: readFieldValue(formData, "phone"),
          email: readFieldValue(formData, "email"),
          service: readFieldValue(formData, "service"),
          message: buildRequestMessageValue(formData),
          sourcePage: window.location.pathname,
          photos: photoFiles,
        });

        form.reset();
        updateConsentSubmitState(form);
        if (usesResultState) {
          setModalState(modal, "success");
        } else {
          setStatusMessage(
            status,
            requestType === "callback"
              ? "Заявка на звонок отправлена."
              : requestType === "message"
                ? "Сообщение отправлено."
              : "Заявка отправлена."
          );
        }
      } catch {
        if (usesResultState) {
          setModalState(modal, "error");
        } else {
          setStatusMessage(
            status,
            "Не удалось отправить заявку. Попробуйте еще раз.",
            true
          );
        }
      } finally {
        if (submitButton) {
          delete submitButton.dataset.submitting;
        }
        updateConsentSubmitState(form);
      }
    });
  });

  document.querySelectorAll(".contact-form").forEach((form) => {
    updateConsentSubmitState(form);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      let status = form.querySelector(".contact-form__status");
      if (!status) {
        status = document.createElement("p");
        status.className = "contact-form__status";
        status.setAttribute("aria-live", "polite");
        form.append(status);
      }

      const submitButton = form.querySelector('[type="submit"]');
      const formData = new FormData(form);

      if (!hasPrivacyConsent(form)) {
        setStatusMessage(status, "Подтвердите согласие на обработку персональных данных.", true);
        updateConsentSubmitState(form);
        return;
      }

      if (submitButton) {
        submitButton.dataset.submitting = "true";
        submitButton.disabled = true;
      }
      setStatusMessage(status, "Отправляем...");

      try {
        await submitRequest({
          requestType: "estimate",
          name: readFieldValue(formData, "name"),
          phone: readFieldValue(formData, "phone"),
          email: readFieldValue(formData, "email"),
          service: readFieldValue(formData, "service"),
          message: readFieldValue(formData, "message"),
          sourcePage: window.location.pathname,
        });

        form.reset();
        updateConsentSubmitState(form);
        setStatusMessage(status, "Сообщение отправлено.");
      } catch {
        setStatusMessage(
          status,
          "Не удалось отправить сообщение. Попробуйте еще раз.",
          true
        );
      } finally {
        if (submitButton) {
          delete submitButton.dataset.submitting;
        }
        updateConsentSubmitState(form);
      }
    });
  });

  const initVideoStories = () => {
    const overlay = document.querySelector("[data-video-stories]");

    if (!overlay) return;

    const track = overlay.querySelector("[data-video-stories-track]");
    const slides = Array.from(overlay.querySelectorAll("[data-video-story-slide]"));

    const pauseVideos = () => {
      overlay.querySelectorAll("video").forEach((video) => {
        video.pause();
      });
    };

    const open = (index = 0) => {
      overlay.hidden = false;
      document.body.classList.add("video-stories-open");

      const slide = slides[Math.max(0, Math.min(slides.length - 1, index))];
      window.requestAnimationFrame(() => {
        slide?.scrollIntoView({ block: "start" });
        const video = slide?.querySelector("video");
        video?.play?.().catch(() => {});
      });
    };

    const close = () => {
      pauseVideos();
      overlay.hidden = true;
      document.body.classList.remove("video-stories-open");
    };

    document.querySelectorAll("[data-video-story-open]").forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number(button.getAttribute("data-video-story-open") || 0);
        open(Number.isFinite(index) ? index : 0);
      });
    });

    document.querySelectorAll("[data-video-stories-open]").forEach((button) => {
      button.addEventListener("click", () => open(0));
    });

    overlay.querySelectorAll("[data-video-stories-close]").forEach((button) => {
      button.addEventListener("click", close);
    });

    track?.addEventListener(
      "scroll",
      () => {
        pauseVideos();
      },
      { passive: true }
    );

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !overlay.hidden) {
        close();
      }
    });
  };

  initVideoStories();

  const initProcessCardParallax = () => {
    const cards = Array.from(
      document.querySelectorAll(
        ".mortgage-redesign__process article, .home-page .home-process__item"
      )
    );
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!cards.length || !finePointer || reduceMotion) return;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const resetCard = new Map();

    cards.forEach((card) => {
      const baseTilt = card.matches(":nth-child(even)") ? 3 : -3;
      const copyLayers = Array.from(card.querySelectorAll("h3, p"));
      const numberLayer = card.querySelector(":scope > span");
      let animationFrame = 0;
      let pointerX = 0;
      let pointerY = 0;

      const render = () => {
        animationFrame = 0;
        const rect = card.getBoundingClientRect();
        const normalizedX = clamp((pointerX - rect.left) / rect.width, 0, 1);
        const normalizedY = clamp((pointerY - rect.top) / rect.height, 0, 1);
        const moveX = normalizedX * 2 - 1;
        const moveY = normalizedY * 2 - 1;

        card.style.setProperty(
          "transform",
          `perspective(900px) translateY(-5px) rotateX(${moveY * -5}deg) rotateY(${moveX * 6}deg) rotateZ(${baseTilt}deg)`,
          "important"
        );
        copyLayers.forEach((layer) => {
          layer.style.setProperty(
            "transform",
            `translate3d(${moveX * 5}px, ${moveY * 4}px, 24px)`,
            "important"
          );
        });
        numberLayer?.style.setProperty(
          "transform",
          `translate3d(${moveX * 10}px, ${moveY * 8}px, 38px)`,
          "important"
        );
        card.style.setProperty("--mortgage-card-glare-x", `${normalizedX * 100}%`);
        card.style.setProperty("--mortgage-card-glare-y", `${normalizedY * 100}%`);
        card.style.setProperty("--mortgage-card-glare-opacity", "1");
        card.classList.add("is-mortgage-parallax-active");
      };

      const reset = () => {
        if (animationFrame) {
          window.cancelAnimationFrame(animationFrame);
          animationFrame = 0;
        }

        card.style.setProperty(
          "transform",
          `perspective(900px) translateY(0) rotateX(0deg) rotateY(0deg) rotateZ(${baseTilt}deg)`,
          "important"
        );
        copyLayers.forEach((layer) => {
          layer.style.setProperty("transform", "translate3d(0, 0, 24px)", "important");
        });
        numberLayer?.style.setProperty(
          "transform",
          "translate3d(0, 0, 38px)",
          "important"
        );
        card.style.setProperty("--mortgage-card-glare-opacity", "0");
        card.classList.remove("is-mortgage-parallax-active");
      };

      resetCard.set(card, reset);

      card.addEventListener("pointermove", (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;

        if (!animationFrame) {
          animationFrame = window.requestAnimationFrame(render);
        }
      });
      card.addEventListener("pointerleave", reset);
      card.addEventListener("pointercancel", reset);
    });

    document.addEventListener(
      "pointermove",
      (event) => {
        cards.forEach((card) => {
          if (!card.classList.contains("is-mortgage-parallax-active")) return;

          const rect = card.getBoundingClientRect();
          const isInside =
            event.clientX >= rect.left &&
            event.clientX <= rect.right &&
            event.clientY >= rect.top &&
            event.clientY <= rect.bottom;

          if (!isInside) resetCard.get(card)?.();
        });
      },
      { passive: true }
    );

    window.addEventListener("blur", () => {
      resetCard.forEach((reset) => reset());
    });
  };

  initProcessCardParallax();

  const initMobileProjectNightMode = () => {
    const cards = Array.from(
      document.querySelectorAll(
        ".home-project-card.listing-card[data-has-night-image='true'], .catalog-project-card.listing-card[data-has-night-image='true']"
      )
    );

    if (!cards.length || typeof window.matchMedia !== "function") return;

    const mobileMedia = window.matchMedia(
      "(max-width: 767px), (hover: none) and (pointer: coarse)"
    );
    let animationFrame = 0;

    const resetCards = () => {
      cards.forEach((card) => {
        card.classList.remove("is-fully-in-view");
      });
    };

    const isFullyInViewport = (card) => {
      const rect = card.getBoundingClientRect();
      const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      const tolerance = 2;

      return (
        rect.width > 0 &&
        rect.height > 0 &&
        rect.top >= -tolerance &&
        rect.left >= -tolerance &&
        rect.bottom <= viewportHeight + tolerance &&
        rect.right <= viewportWidth + tolerance
      );
    };

    const syncCards = () => {
      animationFrame = 0;

      if (!mobileMedia.matches) {
        resetCards();
        return;
      }

      cards.forEach((card) => {
        card.classList.toggle("is-fully-in-view", isFullyInViewport(card));
      });
    };

    const requestSync = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(syncCards);
    };

    window.addEventListener("scroll", requestSync, { passive: true });
    window.addEventListener("resize", requestSync, { passive: true });

    if (typeof mobileMedia.addEventListener === "function") {
      mobileMedia.addEventListener("change", requestSync);
    } else if (typeof mobileMedia.addListener === "function") {
      mobileMedia.addListener(requestSync);
    }

    document.addEventListener(
      "click",
      (event) => {
        const target = event.target;
        if (
          target instanceof Element &&
          target.closest(".home-project-preview__categories button, .project-tabs__button")
        ) {
          window.setTimeout(requestSync, 0);
        }
      },
      true
    );

    syncCards();
  };

  initMobileProjectNightMode();

  const cookieConsentKey = "adamant_cookie_consent_v1";
  const cookieConsentName = "adamant_cookie_consent";

  const hasCookieConsent = () => {
    try {
      if (window.localStorage.getItem(cookieConsentKey)) return true;
    } catch {
      // localStorage can be blocked in private modes.
    }

    return document.cookie
      .split(";")
      .some((part) => part.trim().startsWith(`${cookieConsentName}=`));
  };

  const setCookieConsent = (status) => {
    const value = {
      status,
      updatedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(cookieConsentKey, JSON.stringify(value));
    } catch {
      // Cookie below is the durable fallback.
    }

    document.cookie = `${cookieConsentName}=${encodeURIComponent(status)}; Max-Age=31536000; Path=/; SameSite=Lax`;
  };

  const initCookieConsent = () => {
    if (hasCookieConsent() || document.querySelector("[data-cookie-consent]")) return;

    document.body.insertAdjacentHTML(
      "beforeend",
      `
        <section class="cookie-consent" data-cookie-consent aria-label="Настройки cookies">
          <div>
            <strong>Cookies на сайте</strong>
            <p>Мы используем технические cookies для работы сайта, форм заявок и сохранения настроек. Подробнее — в <a href="/privacy">политике обработки данных</a>.</p>
          </div>
          <div class="cookie-consent__actions">
            <button type="button" data-cookie-accept>Принять</button>
            <button type="button" data-cookie-essential>Только необходимые</button>
          </div>
        </section>
      `
    );

    const banner = document.querySelector("[data-cookie-consent]");
    const closeBanner = (status) => {
      setCookieConsent(status);
      banner?.classList.add("cookie-consent--hidden");
      window.setTimeout(() => banner?.remove(), 220);
    };

    banner?.querySelector("[data-cookie-accept]")?.addEventListener("click", () => {
      closeBanner("accepted");
    });
    banner?.querySelector("[data-cookie-essential]")?.addEventListener("click", () => {
      closeBanner("essential");
    });
  };

  initCookieConsent();
})();


/* TEMPORARY: lead capture disabled - phone buttons just dial. */
(() => {
  document.addEventListener(
    "click",
    (event) => {
      const trigger = event.target instanceof Element ? event.target.closest(".js-open-callback") : null;
      if (!trigger) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const match = (trigger.textContent || "").match(/\+?\d[\d\s()\-]{8,}\d/) || (trigger.getAttribute("aria-label") || "").match(/\+?\d[\d\s()\-]{8,}\d/);
      if (match) window.location.href = "tel:" + match[0].replace(/[^\d+]/g, "");
    },
    true,
  );
})();

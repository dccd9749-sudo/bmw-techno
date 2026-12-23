// Этот файл подключён с defer, поэтому разметка страницы уже загружена.
function initM5Modal() {
    // Открываем окно по названию модели, без плавающей кнопки.
    const openButton = document.querySelector("#m5-info-button");
    if (!openButton) return;

    const root = new URL("../index.html", document.querySelector('script[src$="js/modal.js"]').src);
    const orderLink = document.getElementById("order") ? "#order" : root.href + "?model=m5#order";

    document.body.insertAdjacentHTML("beforeend", `
        <dialog id="m5-info" aria-labelledby="m5-heading">
            <div class="m5-card">
                <button type="button" class="m5-close" aria-label="Закрыть окно" autofocus>×</button>
                <div class="m5-photo" role="img" aria-label="Синий BMW M5 на гоночной трассе"></div>
                <div class="m5-content">
                    <div class="m5-series">BMW M · F90</div>
                    <h2 id="m5-heading">M5 Competition</h2>
                    <dl class="m5-specs">
                        <div><dt>Мощность</dt><dd>625 л. с.</dd></div>
                        <div><dt>Момент</dt><dd>750 Н·м</dd></div>
                        <div><dt>0–100 км/ч</dt><dd>3,3 с</dd></div>
                    </dl>
                    <a href="${orderLink}" class="order-link" data-model="m5">Оставить заявку →</a>
                </div>
            </div>
        </dialog>
    `);

    const modal = document.querySelector("#m5-info");
    const closeButton = modal.querySelector(".m5-close");

    // Открываем окно поверх страницы. Тест-драйв в этот момент останавливает звук.
    openButton.addEventListener("click", function () {
        modal.showModal();
        document.dispatchEvent(new Event("m5-open"));
    });

    closeButton.addEventListener("click", function () {
        modal.close();
    });

    // Карточка заполняет всё окно. Только клик по фону попадёт в сам dialog.
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.close();
        }
    });

    // Escape закрывает dialog автоматически. Стрелки не должны менять ракурс за окном.
    modal.addEventListener("keydown", function (event) {
        event.stopPropagation();
    });
}

initM5Modal();

// На остальных страницах нет слайдера услуг.
function initServiceModal() {
    const modal = document.querySelector("#service-modal");
    if (!modal) return;

    const image = modal.querySelector(".service-image");
    const title = modal.querySelector("#service-title");
    const description = modal.querySelector("#service-description");
    const slides = document.querySelectorAll(".ts__slide");
    const cards = document.querySelectorAll(".ts__cards button");

    // Берём данные прямо из нужного слайда в index.html.
    function openService(slide) {
        image.src = slide.dataset.image;
        image.style.objectPosition = slide.dataset.position || "center";
        title.textContent = slide.querySelector("h2").textContent;
        description.textContent = slide.querySelector("p").textContent;
        modal.showModal();
    }

    slides.forEach(function (slide, index) {
        const details = slide.querySelector(".service-open");

        // Номер слева только меняет слайд. Карточка ещё и открывает окно.
        cards[index].addEventListener("click", function () {
            openService(slide);
        });

        details.addEventListener("click", function () {
            openService(slide);
        });
    });

    modal.querySelector(".service-close").addEventListener("click", function () {
        modal.close();
    });

    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            modal.close();
        }
    });
}

// Ждём, пока script.js создаст кнопки с фотографиями.
document.addEventListener("DOMContentLoaded", initServiceModal);

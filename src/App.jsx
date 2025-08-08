import React from "react";

function App() {
  return (
    <>
      <FactoryHero />
      <CategoriesSection />
      <AboutCompany />
      <ProductionStats />
      <RecommendedProducts/>
      <NewsSection/>
      <BrandLogos/>
      <ContactForm/>
      <Footer/>
    </>
  );
}
export default App;

const FactoryHero = () => {
  return (
    <div className="factory-wrapper">
      {/* Top Bar */}
      <div className="bg-light py-2 border-bottom small">
        <div className="container d-flex justify-content-between align-items-center">
          <div>
            <strong>РУСТРАК</strong> — Завод-производитель и услуги
            автоспецтехники
          </div>
          <div className="d-flex align-items-center gap-3">
            <span>Время работы: Пн-Пт 9:00-17:00</span>
            <span>+7 (922) 000-00-00</span>
            <button className="btn btn-outline-secondary btn-sm">Войти</button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold text-warning" href="#">
            Каталог
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  О нас
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Модели
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Сервис
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Новости
                </a>
              </li>
              <li className="nav-item mx-2">
                <a className="nav-link" href="#">
                  Контакты
                </a>
              </li>
            </ul>
            <form className="d-flex me-3">
              <input
                className="form-control form-control-sm me-2"
                type="search"
                placeholder="Поиск"
              />
              <button className="btn btn-outline-dark btn-sm" type="submit">
                🔍
              </button>
            </form>
            <div>
              <button className="btn btn-outline-dark btn-sm me-2">❤️</button>
              <button className="btn btn-outline-dark btn-sm">🛒</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="factory-hero d-flex align-items-center text-white">
        <div className="container">
          <div className="col-md-6">
            <h1 className="fw-bold">Завод-производитель автоспецтехники</h1>
            <p className="mb-4">
              ООО «Рустрак» — 100% контроль за производством, гарантированное
              качество и надёжная спецтехника для ваших задач.
            </p>
            <div className="d-flex gap-3">
              <button className="btn btn-warning text-dark fw-semibold">
                Посмотреть каталог
              </button>
              <button className="btn btn-outline-light fw-semibold">
                Оставить заявку
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const categories = [
  { title: "Автофургоны", count: "27 моделей", img: "./imgs/fura.png" },
  { title: "Автофургоны", count: "27 моделей", img: "./imgs/fura.png" },
  { title: "Автофургоны", count: "27 моделей", img: "./imgs/fura.png" },
  { title: "Автофургоны", count: "27 моделей", img: "./imgs/fura.png" },
];

const CategoriesSection = () => {
  return (
    <section className="py-5 container">
      <h3 className="mb-4 fw-bold">Категории</h3>
      <div className="row g-4">
        {categories.map((cat, index) => (
          <div className="col-md-3" key={index}>
            <div className="card text-center category-card p-3 h-100 shadow-sm">
              <img
                src={cat.img}
                alt={cat.title}
                className="img-fluid mx-auto mb-3"
                style={{ height: "100px" }}
              />
              <h6 className="fw-bold">{cat.title}</h6>
              <p className="text-muted small">{cat.count}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const AboutCompany = () => {
  return (
    <section className="about-company container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h4 className="fw-bold mb-3">
            О компании <span className="text-warning">Рустрак</span>
          </h4>
          <p className="text-muted">
            Наша компания не стремится захватить весь рынок. Мы просто хотим
            предложить своим клиентам достойный продукт и сервис.
          </p>
          <p className="text-muted">
            Мы постоянно расширяем ассортимент, и на сегодня вы можете купить у
            нас более 100 моделей автофургонов.
          </p>
          <button className="btn btn-warning mt-3 px-4 py-2">Подробнее</button>
        </div>
        <div className="col-md-6 text-center">
          <img src="./imgs/rustrak.png" alt="Компания" className="img-fluid" />
        </div>
      </div>
    </section>
  );
};

const ProductionStats = () => {
  return (
    <>
      {/* Yellow Stats Section */}
      <section className="bg-warning text-dark py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 mb-4 mb-md-0">
              <h2 className="fw-bold">5</h2>
              <p className="mb-1">лет</p>
              <small>
                За 5 лет своей деятельности ООО «Рустрак» произвёл свыше 1000
                единиц спецтехники
              </small>
            </div>
            <div className="col-md-4 mb-4 mb-md-0">
              <h2 className="fw-bold">95</h2>
              <p className="mb-1">субъектов</p>
              <small>
                Мы обслужили 95 субъектов РФ — от Калининграда до Владивостока
              </small>
            </div>
            <div className="col-md-4">
              <h2 className="fw-bold">10</h2>
              <p className="mb-1">концернов</p>
              <small>
                ООО «Рустрак» дорожит доверием ведущих концернов страны, включая
                «Газпром»
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* Infographic Section */}
      <section className="py-5">
        {/* <div className="container"> */}
        <div className="row align-items-center">
          <div className="col-md-7 text-center mb-4 mb-md-0">
            <div className="position-relative infographic-wrapper">
              <img
                src="./imgs/kran.png"
                alt="Truck diagram"
                className="img-fluid"
              />
              {/* Example of a label — you can place more */}
              <div className="info-label top-label">
                Собственное производство полного цикла
              </div>
            </div>
          </div>
          <div className="col-md-5">
            <div className=" set d-flex flex-column  align-items-start mb-3">
              <img
                src="./imgs/setting.png"
                alt="icon"
                className="me-3"
                style={{ width: 80 }}
              />
              <p className="text-muted">
                Производство располагается в цехах площадью более 700 квадратных
                метров. Производство укомплектовано современным оборудованием:
                Плазменная резка, окрасочная камера, дробеструиная камера,
                сварочные полуавтоматы, листогибочные станки, станок
                ленточнопильныи и др.
              </p>
            </div>
          </div>
        </div>
        {/* </div> */}
      </section>
    </>
  );
};

const trucks = [
  {
    title: "HYUNDAI HD 78 с промтоварным фургоном",
    price: "от 352 000₽",
    img:'./imgs/isuzi.png'
  },
  {
    title: "HYUNDAI HD 78 с промтоварным фургоном",
    price: "от 352 000₽",
    img: './imgs/isuzi.png'
  },
  {
    title: "HYUNDAI HD 78 с промтоварным фургоном",
    price: "от 352 000₽",
    img: './imgs/isuzi.png'
  },
  {
    title: "HYUNDAI HD 78 с промтоварным фургоном",
    price: "от 352 000₽",
    img: './imgs/isuzi.png'
  },
];

const news = [
  {
    date: "15.06.2021",
    title: "КАМАЗ готовит конкурента ГАЗель и Валдая (первые ФОТО)",
    img: './imgs/zavod.png'
  },
  {
    date: "15.06.2021",
    title: "КАМАЗ готовит конкурента ГАЗель и Валдая (первые ФОТО)",
    img: './imgs/zavod.png'
  },
  {
    date: "15.06.2021",
    title: "КАМАЗ готовит конкурента ГАЗель и Валдая (первые ФОТО)",
    img: './imgs/zavod.png'
  },
  {
    date: "15.06.2021",
    title: "КАМАЗ готовит конкурента ГАЗель и Валдая (первые ФОТО)",
    img: './imgs/zavod.png'
  },
];

const RecommendedProducts = () => (
  <div className="container my-4">
    <h4 className="mb-4">Рекомендуемая продукция</h4>
    <div className="row">
      {trucks.map((truck, idx) => (
        <div className="col-md-3 mb-3" key={idx}>
          <div className="card h-100 shadow-sm product-card">
            <img src={truck.img} className="card-img-top" alt="truck" />
            <div className="card-body">
              <p className="card-text small">{truck.title}</p>
              <h6 className="text-primary">{truck.price}</h6>
              <button className="btn btn-warning btn-sm">Подробнее</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);
const NewsSection = () => (
  <div className="container my-4">
    <h4 className="mb-4">Новости</h4>
    <div className="row">
      {news.map((item, idx) => (
        <div className="col-md-3 mb-3" key={idx}>
          <div className="card h-100 shadow-sm news-card">
            <img src={item.img} className="card-img-top" alt="news" />
            <div className="card-body">
              <p className="card-text small text-muted mb-1">{item.date}</p>
              <p className="card-text small">{item.title}</p>
              <button className="btn btn-link p-0">Подробнее</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const BrandLogos = () => (
  <div className="container my-5 text-center">
   <div className="row align-items-center">
    <div className="col-md-12">
      <img src="./imgs/foter.png" alt="" className="img-fluid" />
    </div>
   </div>
      </div>
);

const ContactForm = () => (

  <div className="contact-section py-5">
    <div className="container">
      <div className="row align-items-center">
        <div className="col-md-6">
          <h4 className="fw-bold">ОСТАЛИСЬ ВОПРОСЫ?</h4>
          <p className="text-muted">
            Оставьте свои контактные данные, и мы перезвоним вам в ближайшее время
          </p>
          <form className="d-flex gap-2 flex-wrap">
            <input type="text" className="form-control" placeholder="Имя Иванов" />
            <input type="text" className="form-control" placeholder="Телефон" />
            <button className="btn btn-warning">Отправить запрос</button>
          </form>
          <small className="text-muted d-block mt-2">
            Нажимая на кнопку, вы соглашаетесь на обработку персональных данных
          </small>
        </div>
        <div className="col-md-6 text-end">
          <img src="./imgs/belgi.png" alt="truck" className="img-fluid" />
        </div>
      </div>
    </div>
  </div>
);
const Footer = () => (
  <footer className="footer bg-dark text-light py-4 mt-5">
    <div className="container">
      <div className="row">
        <div className="col-md-6 mb-3">
          <button className="btn btn-warning">Заказать звонок</button>
        </div>
        <div className="col-md-6 d-flex justify-content-end align-items-center">
          <div className="social-icons d-flex gap-3">
          <i className="fa-brands fa-facebook fs-4"></i>
          <i className="fa-brands fa-square-twitter fs-4"></i> 
          <i class="fa-brands fa-google fs-4"></i>                                                                                                                                                                                                                                                                                                               
          <i className="fa-brands fa-square-instagram fs-4"></i>
          <i className="fa-brands fa-youtube fs-4"></i>
          </div>
        </div>
      </div>
    </div>
  </footer>
);



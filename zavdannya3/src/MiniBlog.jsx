import './MiniBlog.css';

function MiniBlog() {
  return (
    <div className="blog-card">
      <h2>Мій перший блог-пост</h2>
      <p>Сьогодні я почав вивчати React і вже створив свій перший компонент!</p>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Camponotus_flavomarginatus_ant.jpg/640px-Camponotus_flavomarginatus_ant.jpg"
        alt="Blogging"
        className="blog-img"
      />
      <ul className="tags">
        <li>React</li>
        <li>JSX</li>
        <li>Frontend</li>
      </ul>
      <a href="https://react.dev" target="_blank" rel="noreferrer">
        Документація React
      </a>
    </div>
  );
}

export default MiniBlog;

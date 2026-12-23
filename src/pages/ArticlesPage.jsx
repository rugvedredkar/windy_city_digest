import ArticleList from '../components/ArticleList.jsx';

export default function ArticlesPage() {
  return (
    <div className="page-header">
      <div className="container">
        <h1>All stories</h1>
        <p>Every neighborhood, newest first — placeholder listing.</p>
      </div>
      <ArticleList />
    </div>
  );
}

// Add your YouTube video IDs here
const videos = [{ id: "", title: "[Outreach title]", note: "[Place and date]" }];
export default function Outreach() {
  return (<><h1>Our outreach</h1><div className="grid">{videos.map((v, i) => (<article className="card" key={i}>
    {v.id ? <iframe width="100%" height="200" src={`https://www.youtube-nocookie.com/embed/${v.id}`} title={v.title} allowFullScreen /> : <p>Video coming soon</p>}
    <h2>{v.title}</h2><p>{v.note}</p></article>))}</div></>);
}

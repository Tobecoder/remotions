import {useId,useLayoutEffect,useRef,useState} from 'react';
import type {MaterialId} from './catalog';
import {exampleSegments,getExampleUsage,getMaterialExamples,materialExamples,type MaterialExample} from './exampleRegistry';

const segmentLabel=(segment:string)=>`第 ${Number(segment.slice(0,2))} 段`;

const Example=({example,inGallery=false}:{example:MaterialExample;inGallery?:boolean})=>{
  const [open,setOpen]=useState(false),id=useId();
  return <div className="material-example" data-material-example={example.id}>
    {inGallery&&<>
      {!open&&<img className="example-poster" src={example.preview.poster} alt="" loading="lazy"/>}
      <div className="example-card-heading"><h3>{example.name}</h3><span>{segmentLabel(example.segment)}</span></div>
      <p>{example.description}</p>
    </>}
    <button type="button" className="example-toggle" aria-expanded={open} aria-controls={id}
      aria-label={inGallery?`${open?'收起':'查看'}范例预览 · ${example.name}`:undefined} onClick={()=>setOpen(value=>!value)}>
      {inGallery?open?'收起预览':'播放与用法':`${open?'收起':'查看'}完整范例 · ${example.name}`}
    </button>
    {open&&<section id={id} className="example-content" aria-label={`${example.name}完整范例`}>
      <div className="example-heading">{!inGallery&&<strong>{example.name}</strong>}<span>{Number((example.composition.durationInFrames/example.composition.fps).toFixed(2))} 秒 · {example.reviewStatus==='approved'?'已确认':'待确认'}</span></div>
      <video aria-label={`${example.name}完整范例预览`} src={example.preview.video} poster={example.preview.poster} controls muted playsInline preload="none" autoPlay={inGallery}/>
      {!inGallery&&<p>{example.description}</p>}
      <dl><dt>适合</dt><dd>{example.useCases.join(' · ')}</dd><dt>可以替换</dt><dd>{example.replaceable.join('、')}</dd><dt>沿用效果</dt><dd>{example.preserve.join('；')}</dd></dl>
      <details className="material-code"><summary>查看范例用法</summary><pre><code>{getExampleUsage(example)}</code></pre><a className="example-guide" href={example.preview.guide} target="_blank" rel="noreferrer">完整使用说明 ↗</a></details>
    </section>}
  </div>;
};

const defaultExampleCount = 3;

export const MaterialExamples = ({materialId}: {materialId: MaterialId}) => {
  const [showMore, setShowMore] = useState(false);
  const moreId = useId();
  const examples = getMaterialExamples(materialId);
  const moreExamples = examples.slice(defaultExampleCount);

  return <>
    {examples.slice(0, defaultExampleCount).map(example => <Example key={example.id} example={example}/>)}
    {moreExamples.length > 0 && <>
      <button type="button" className="example-toggle example-list-toggle" aria-expanded={showMore} aria-controls={moreId}
        onClick={() => setShowMore(value => !value)}>
        {showMore ? '收起更多范例' : `显示更多范例（${moreExamples.length} 个）`}
      </button>
      <div id={moreId} hidden={!showMore}>
        {showMore && moreExamples.map(example => <Example key={example.id} example={example}/>)}
      </div>
    </>}
  </>;
};

export const CompleteExampleGallery = () => {
  const [query, setQuery] = useState('');
  const [segment, setSegment] = useState('');
  const section = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (window.location.hash === '#examples') section.current?.scrollIntoView({behavior:'instant'});
  }, []);
  const normalized = query.trim().toLowerCase();
  const examples = [...materialExamples].reverse().filter(example =>
    (!segment || example.segment === segment) &&
    [example.name, example.description, ...example.useCases].join(' ').toLowerCase().includes(normalized));
  return <section id="examples" ref={section} className="workspace" aria-labelledby="examples-heading">
    <div className="section-heading">
      <h2 id="examples-heading">完整范例</h2>
      <div className="example-filters">
        <select aria-label="按原片分段筛选" value={segment} onChange={event=>setSegment(event.target.value)}>
          <option value="">全部分段</option>
          {exampleSegments.map(id=><option key={id} value={id}>{segmentLabel(id)}</option>)}
        </select>
        <input type="search" className="example-search" aria-label="搜索完整范例" placeholder="搜索镜头或用途" value={query} onChange={event=>setQuery(event.target.value)}/>
      </div>
    </div>
    <div className="material-grid example-gallery">
      {examples.map(example=><Example key={example.id} example={example} inGallery/>)}
    </div>
    {examples.length===0&&<p role="status">没有匹配的范例</p>}
  </section>;
};

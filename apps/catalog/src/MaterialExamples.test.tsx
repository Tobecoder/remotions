/** @vitest-environment jsdom */
import {afterEach,describe,expect,it} from 'vitest';
import {cleanup,fireEvent,render,screen} from '@testing-library/react';
import {CompleteExampleGallery, MaterialExamples} from './MaterialExamples';

afterEach(cleanup);

describe('full examples associated with a standalone material',()=>{
  it('opens and unloads the original writing comparison with its replacement guide',()=>{
    const {container}=render(<MaterialExamples materialId="typewriter-comparison"/>);
    const toggle=screen.getByRole('button',{name:'查看完整范例 · 自己写与 AI 写'});
    expect(container.querySelector('video')).toBeNull();fireEvent.click(toggle);
    const panel=screen.getByRole('region',{name:'自己写与 AI 写完整范例'});
    expect(panel.querySelector('video')!.getAttribute('src')).toBe('/examples/writing-comparison.mp4');
    expect(panel.querySelector('video')!.getAttribute('poster')).toBe('/examples/writing-comparison.jpg');
    expect(panel.textContent).toContain('7 秒');expect(panel.textContent).toContain('待确认');
    expect(panel.querySelector('code')!.textContent).toContain('component={WritingComparisonExample}');
    expect(panel.querySelector('.example-guide')!.getAttribute('href')).toBe('/examples/writing-comparison.md');
    fireEvent.click(toggle);expect(container.querySelector('video')).toBeNull();
  });
  it('opens the linked comparison and unloads its video when closed',()=>{
    const {container}=render(<MaterialExamples materialId="progress-row"/>);
    const toggle=screen.getByRole('button',{name:'查看完整范例 · 进度对比'});
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(container.querySelector('video')).toBeNull();
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    const panel=screen.getByRole('region',{name:'进度对比完整范例'});
    expect(panel.id).toBe(toggle.getAttribute('aria-controls'));
    const video=panel.querySelector('video')!;
    expect(video.getAttribute('src')).toBe('/examples/progress-row-comparison.mp4');
    expect(video.getAttribute('poster')).toBe('/examples/progress-row-comparison.jpg');
    expect(video.controls).toBe(true);expect(video.muted).toBe(true);expect(video.autoplay).toBe(false);
    expect(panel.textContent).toContain('待确认');
    expect(panel.textContent).toContain('可以替换');expect(panel.textContent).toContain('沿用效果');
    expect(panel.querySelector('code')!.textContent).toContain('component={ProgressRowExample}');
    fireEvent.click(toggle);
    expect(container.querySelector('video')).toBeNull();
  });
  it('opens the original screen-to-perspective transition from its material card',()=>{
    const {container}=render(<MaterialExamples materialId="perspective-panel"/>);
    fireEvent.click(screen.getByRole('button',{name:'查看完整范例 · 片头制作方法与透视分层'}));
    expect(container.querySelector('video')!.getAttribute('src')).toBe('/examples/opening-layer-explosion.mp4');
  });
  it('shows three examples by default and unloads extra previews when the list is collapsed',()=>{
    const {container}=render(<MaterialExamples materialId="card-entrance"/>);
    const visibleIds=()=>Array.from(container.querySelectorAll<HTMLElement>('[data-material-example]'),item=>item.dataset.materialExample);
    const firstThree=['document-focus-gallery','preparation-cards','three-step-flow'];
    const extraExampleName='查看完整范例 · 方法切换与操作步骤';
    const toggle=screen.getByRole('button',{name:/显示更多范例/});

    expect(visibleIds()).toEqual(firstThree);
    expect(screen.queryByRole('button',{name:extraExampleName})).toBeNull();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(visibleIds().slice(0,4)).toEqual([...firstThree,'tutorial-walkthrough']);
    fireEvent.click(screen.getByRole('button',{name:extraExampleName}));
    expect(container.querySelector('video')?.getAttribute('src')).toBe('/examples/tutorial-walkthrough.mp4');

    fireEvent.click(screen.getByRole('button',{name:'收起更多范例'}));
    expect(visibleIds()).toEqual(firstThree);
    expect(container.querySelector('video')).toBeNull();
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
  });
  it('omits the disclosure when all three examples already fit',()=>{
    const {container}=render(<MaterialExamples materialId="document-window"/>);
    expect(container.querySelectorAll('[data-material-example]')).toHaveLength(3);
    expect(screen.queryByRole('button',{name:/显示更多范例/})).toBeNull();
  });
  it('opens the whole section, collapse and summary hold from the independent collapse action',()=>{
    const {container}=render(<MaterialExamples materialId="content-collapse"/>);
    const toggle=screen.getByRole('button',{name:'查看完整范例 · 小节收束'});
    fireEvent.click(toggle);
    const panel=screen.getByRole('region',{name:'小节收束完整范例'});
    expect(panel.querySelector('video')!.getAttribute('src')).toBe('/examples/section-collapse.mp4');
    expect(panel.textContent).toContain('11 秒');expect(panel.textContent).toContain('待确认');
    expect(panel.textContent).toContain('完整场景内容（静态或逐帧动画）');
    expect(panel.querySelector('code')!.textContent).toContain('component={SectionCollapseExample}');
    expect(panel.querySelector('.example-guide')!.getAttribute('href')).toBe('/examples/section-collapse.md');
    fireEvent.click(toggle);expect(container.querySelector('video')).toBeNull();
  });
  it('reuses the existing section example for the complete multi-route explanation and collapse',()=>{
    const {container}=render(<MaterialExamples materialId="branching-paths"/>);
    const toggle=screen.getByRole('button',{name:'查看完整范例 · 小节收束'});
    fireEvent.click(toggle);
    const panel=screen.getByRole('region',{name:'小节收束完整范例'});
    expect(panel.querySelector('video')!.getAttribute('src')).toBe('/examples/section-collapse.mp4');
    expect(panel.textContent).toContain('多路径讲解完成后');expect(panel.textContent).toContain('11 秒');
    expect(panel.querySelector('code')!.textContent).toContain('component={SectionCollapseExample}');
    fireEvent.click(toggle);expect(container.querySelector('video')).toBeNull();
  });
  it('shares the chapter thumbnail handoff across collapse and heading without replacing the summary example',()=>{
    const {container,rerender}=render(<MaterialExamples materialId="content-collapse"/>);
    for(const materialId of ['content-collapse','chapter-heading'] as const){
      rerender(<MaterialExamples materialId={materialId}/>);
      expect(container.querySelectorAll('[data-material-example]')).toHaveLength(materialId==='content-collapse'?3:2);
      const toggle=screen.getByRole('button',{name:'查看完整范例 · 章节缩略卡'});
      fireEvent.click(toggle);
      const panel=screen.getByRole('region',{name:'章节缩略卡完整范例'});
      expect(panel.querySelector('video')!.getAttribute('src')).toBe('/examples/scene-thumbnail.mp4');
      expect(panel.textContent).toContain('4 秒');expect(panel.textContent).toContain('前后两节标题与说明');
      expect(panel.querySelector('code')!.textContent).toContain('component={SceneThumbnailExample}');
      expect(panel.querySelector('.example-guide')!.getAttribute('href')).toBe('/examples/scene-thumbnail.md');
      fireEvent.click(toggle);expect(container.querySelector('video')).toBeNull();
    }
  });
  it('opens the complete spotlight sequence with its return and content-replacement guidance',()=>{
    render(<MaterialExamples materialId="card-spotlight"/>);
    fireEvent.click(screen.getByRole('button',{name:'查看完整范例 · 卡片放大回位'}));
    const panel=screen.getByRole('region',{name:'卡片放大回位完整范例'});
    expect(panel.querySelector('video')!.getAttribute('src')).toBe('/examples/card-spotlight-return.mp4');
    expect(panel.textContent).toContain('4 秒');
    expect(panel.textContent).toContain('放大内容或随时间更新的画面');
    expect(panel.textContent).toContain('来源缩略图和前景内容使用同一时间');
    expect(panel.querySelector('code')!.textContent).toContain('component={CardSpotlightExample}');
  });
  it('opens the same complete document explanation from each of its linked materials',()=>{
    const {container,rerender}=render(<MaterialExamples materialId="document-window"/>);
    for(const materialId of ['document-window','highlight-box','collapsing-title'] as const){
      rerender(<MaterialExamples materialId={materialId}/>);
      expect(container.querySelectorAll('[data-material-example="script-document-guide"]')).toHaveLength(1);
      const toggle=screen.getByRole('button',{name:'查看完整范例 · 脚本文档讲解'});
      fireEvent.click(toggle);
      const panel=screen.getByRole('region',{name:'脚本文档讲解完整范例'});
      expect(panel.querySelector('video')!.getAttribute('src')).toBe('/examples/script-document-guide.mp4');
      expect(panel.querySelector('code')!.textContent).toContain('component={ScriptDocumentExample}');
      expect(panel.textContent).toContain('12 秒');expect(panel.textContent).toContain('可以替换');
      fireEvent.click(toggle);
      expect(container.querySelector('video')).toBeNull();
    }
  });
  it('shares one gallery and focus preview between card entry and foreground focus',()=>{
    const {container,rerender}=render(<MaterialExamples materialId="card-entrance"/>);
    for(const materialId of ['card-entrance','focus-layer'] as const){
      rerender(<MaterialExamples materialId={materialId}/>);
      const toggle=screen.getByRole('button',{name:'查看完整范例 · 文档聚焦'});
      fireEvent.click(toggle);
      const panel=screen.getByRole('region',{name:'文档聚焦完整范例'});
      expect(panel.querySelector('video')!.getAttribute('src')).toBe('/examples/document-focus-gallery.mp4');
      expect(panel.querySelector('code')!.textContent).toContain('component={DocumentFocusExample}');
      expect(panel.textContent).toContain('6 秒');expect(panel.textContent).toContain('资料卡标题和摘要');
      fireEvent.click(toggle);expect(container.querySelector('video')).toBeNull();
    }
  });
  it('opens the same complete preparation-to-output example from all three associated materials',()=>{
    const {container,rerender}=render(<MaterialExamples materialId="card-entrance"/>);
    for(const materialId of ['card-entrance','content-collapse','agent-pipeline'] as const){
      rerender(<MaterialExamples materialId={materialId}/>);
      const toggle=screen.getByRole('button',{name:'查看完整范例 · 素材准备卡'});
      fireEvent.click(toggle);
      const panel=screen.getByRole('region',{name:'素材准备卡完整范例'});
      expect(panel.querySelector('video')!.getAttribute('src')).toBe('/examples/preparation-cards.mp4');
      expect(panel.textContent).toContain('6.4 秒');expect(panel.textContent).toContain('卡片名称和说明');
      expect(panel.querySelector('code')!.textContent).toContain('component={PreparationCardsExample}');
      expect(panel.querySelector('.example-guide')!.getAttribute('href')).toBe('/examples/preparation-cards.md');
      fireEvent.click(toggle);expect(container.querySelector('video')).toBeNull();
    }
  });
});

it('searches the complete gallery and starts only the selected preview',()=>{
  const {container}=render(<CompleteExampleGallery/>);
  const search=screen.getByRole('searchbox',{name:'搜索完整范例'});
  expect(container.querySelectorAll('[data-material-example]')).toHaveLength(66);
  expect(container.querySelector('video')).toBeNull();
  fireEvent.change(search,{target:{value:'绕窗'}});
  expect(container.querySelectorAll('[data-material-example]')).toHaveLength(1);
  const toggle=screen.getByRole('button',{name:'查看范例预览 · 窗口翻转与绕窗飞卡'});
  fireEvent.click(toggle);
  const video=screen.getByRole('region',{name:'窗口翻转与绕窗飞卡完整范例'}).querySelector('video')!;
  expect(video.getAttribute('src')).toBe('/examples/skill-window-orbit.mp4');
  expect(video.autoplay).toBe(true);
  fireEvent.change(search,{target:{value:'不存在的镜头'}});
  expect(screen.getByRole('status').textContent).toBe('没有匹配的范例');
  expect(container.querySelector('video')).toBeNull();
});

it('filters by source segment and searches within that segment',()=>{
  const {container}=render(<CompleteExampleGallery/>);
  const segment=screen.getByRole('combobox',{name:'按原片分段筛选'});
  fireEvent.change(segment,{target:{value:'12-Narration'}});
  expect(container.querySelectorAll('[data-material-example]')).toHaveLength(4);
  expect(screen.getAllByText('第 12 段')).toHaveLength(5);
  expect(screen.getByRole('heading',{name:'吉祥物连跳与波形变绿'})).toBeTruthy();
  expect(screen.getByRole('heading',{name:'音色描述与文档飞入 Agent'})).toBeTruthy();

  fireEvent.change(screen.getByRole('searchbox',{name:'搜索完整范例'}),{target:{value:'话筒抖动'}});
  expect(container.querySelectorAll('[data-material-example]')).toHaveLength(1);
  expect(screen.getByRole('heading',{name:'标签描边、散开与话筒抖动'})).toBeTruthy();
  fireEvent.change(segment,{target:{value:'04-Material-Notes'}});
  expect(screen.getByRole('status').textContent).toBe('没有匹配的范例');
});

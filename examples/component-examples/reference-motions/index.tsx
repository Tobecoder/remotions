import {Composition, registerRoot} from 'remotion';
import {ReferenceMotionExample} from './Example';
import {referenceMotionExamples} from './definition';

registerRoot(() => <>
  {referenceMotionExamples.map(({id, composition, defaultProps}) => <Composition key={id} {...composition}
    component={ReferenceMotionExample} defaultProps={defaultProps}/>)}
</>);

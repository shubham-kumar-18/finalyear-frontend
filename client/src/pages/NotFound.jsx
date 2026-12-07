import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound(){return <div className="not-found"><div className="not-found-icon"><Compass size={27}/></div><div className="eyebrow">A LITTLE DETOUR</div><h1>That page isn’t<br/>on this map.</h1><p>Looks like this path hasn’t been built yet. Your next step is just around the corner.</p><Link to="/" className="button button-primary"><ArrowLeft size={15}/> Head back to your workspace</Link></div>}

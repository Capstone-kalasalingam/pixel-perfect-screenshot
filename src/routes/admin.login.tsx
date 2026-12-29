import {createFileRoute,Link} from '@tanstack/react-router';
import {useDemo} from '@/components/medicare/store';
import {Logo,Button,DemoNotice} from '@/components/medicare/shared';
import {pageHead} from '@/lib/demo';
export const Route=createFileRoute('/admin/login')({head:()=>pageHead('Admin preview'),component:Login});
function Login(){const {setAdmin}=useDemo();const navigate=Route.useNavigate();return <div className="admin-login"><div className="form-panel"><Logo/><h1>A clear view of your business.</h1><p>Enter the management UI preview. No credentials are checked and no real administrator account exists.</p><form className="form-grid" onSubmit={e=>{e.preventDefault();setAdmin(true);navigate({to:'/admin'});}}><label className="full">Demo email<input type="email" required defaultValue="admin@medicarepharma.example"/></label><label className="full">Password (preview only)<input type="password" required minLength={6} placeholder="Any 6+ characters" autoComplete="off"/></label><Button className="full">Enter admin preview</Button></form><DemoNotice/><Link className="text-link" to="/">← Back to website</Link></div></div>;}

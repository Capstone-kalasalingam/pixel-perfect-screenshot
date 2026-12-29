import {createFileRoute} from '@tanstack/react-router';
import {PublicLayout,PageIntro,CategoryCards,DemoNotice} from '@/components/medicare/shared';
import {pageHead} from '@/lib/demo';
export const Route=createFileRoute('/categories')({head:()=>pageHead('Product categories'),component:()=> <PublicLayout><PageIntro title="Product categories" description="Find the right place to start exploring our healthcare collection."/><section className="section container"><CategoryCards/><DemoNotice/></section></PublicLayout>});

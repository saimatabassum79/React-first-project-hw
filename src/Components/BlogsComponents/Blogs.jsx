import Blog from './Blog';

const Blogs = ({blogs,selectId}) => {
    const newFilter=selectId?blogs.filter(blog=>blog.category_id==selectId):[...blogs].sort((a,b)=>b.views-a.views)
      
    return (
        <div className=''>
             <div>
                {
                    newFilter.map(blog=><Blog blog={blog} key={blog.id} ></Blog>)
                }
             </div>
        </div>
    );
};

export default Blogs;
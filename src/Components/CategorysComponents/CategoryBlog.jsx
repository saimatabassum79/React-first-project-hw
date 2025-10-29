import React from 'react';

const CategoryBlog = ({blogs,selectId}) => {
   
  const filterBlog= selectId  ? blogs.filter(blog=>blog.category_id==selectId): blogs;
    return (
        <div className=''>
            {
                filterBlog.map(blog=>(
                    <div className='flex items-center bg-[#FFFFFF]  gap-4 border p-3 border-gray-300 rounded-md mb-2'>
                        <img className='h-20 w-20 rounded-md ' src={blog.image} alt="" />
                        <div>
                            <p className='text-[13px]'>{blog.title}</p>
                             <div className='flex items-center justify-between'>
                                                  <p className='text-[12px] py-1'>{blog.author}</p>
        <button onClick={()=>document.getElementById(`modal_${blog.id}`).showModal()} className="btn bg-[#FB5875] text-[#ffffff] h-6 mb-1 w-20 text-[10px]">Read Blog</button>
        <dialog id={`modal_${blog.id}`} className="modal">
   <div className="modal-box max-w-4xl  ">
    <form method="dialog">
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    </form>
     <div className='flex items-center   '>
    <img className='w-70 h-50 content-center rounded-md'
      src={blog.image}
      alt="Movie" />
  
  <div className="card-body">
    <h2 className="card-title text-[#18181B] text-[18px]">{blog.title}</h2>
    <div className='flex items-center gap-4 text-[15px]'>
        <p className=''>{blog.author}</p>
        <p>{blog.date}</p>
        </div>
        
        <p className='text-[13px]'>{blog.long_description}</p>
    <div className=" flex items-center justify-between">
      <div className='flex items-center gap-4 text-[13px]'><p>Read Time {blog.read_time} </p>
      <p>Total Views {blog.views}</p></div>
        
    </div>
  </div>
     </div>
  </div>
         </dialog>
                             </div>

                        </div>
                    </div>
                ))
            }
        </div>
    );
};

export default CategoryBlog;
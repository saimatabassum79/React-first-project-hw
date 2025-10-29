import React from 'react';

const Blog = ({blog}) => {
    const {id,title,author,image,date,short_description,views,read_time,long_description}=blog;
    
    return (
        <div className="card card-side bg-base-100  shadow-sm text-[#6A7282] mb-3 ">
  
    <img className='w-50 h-52 content-center rounded-md'
      src={image}
      alt="Movie" />
  <div className="card-body">
    <h2 className="card-title text-[#18181B]">{title}</h2>
    <div className='flex items-center gap-8'>
        <p>{author}</p>
        <p>{date}</p>
        </div>
        <p className='w-10/12'>{short_description}</p>
    <div className=" flex items-center justify-between">
      <div className='flex items-center gap-4'><p>Read Time {read_time} </p>
      <p>Total Views {views}</p></div>
      <button onClick={()=>document.getElementById(`modal_${id}`).showModal()} className="btn bg-[#FB5875] text-[#ffffff]">Read Blog</button>
        <dialog id={`modal_${id}`} className="modal">
  <div className="modal-box max-w-4xl  ">
    <form method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    </form>
     <div className='flex items-center   '>
    <img className='w-70 h-50 content-center rounded-md'
      src={image}
      alt="Movie" />
  
  <div className="card-body">
    <h2 className="card-title text-[#18181B] text-[18px]">{title}</h2>
    <div className='flex items-center gap-4 text-[15px]'>
        <p className=''>{author}</p>
        <p>{date}</p>
        </div>
        
        <p className='text-[13px]'>{long_description}</p>
    <div className=" flex items-center justify-between">
      <div className='flex items-center gap-4 text-[13px]'><p>Read Time {read_time} </p>
      <p>Total Views {views}</p></div>
        
    </div>
  </div>
     </div>
  </div>
</dialog>
    </div>
  </div>


      </div>

    );
};

export default Blog;
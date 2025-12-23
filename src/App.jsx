import React from 'react'
import Cards from './assets/components/Cards'



const App = () => {

 const users = [
  {
    name: "Noah Thompson",
    about: "Product Designer who focuses on simplicity & usability.",
    likes: "72.9K",
    posts: "828",
    views: "342.9K",
    profileImage:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&fit=crop",
    bannerImage:
      "https://images.unsplash.com/photo-1503264116251-35a269479413?w=800&fit=crop",
  },
  {
    name: "Ava Collins",
    about: "UI/UX Designer passionate about clean and user-friendly interfaces.",
    likes: "54.2K",
    posts: "612",
    views: "210.4K",
    profileImage:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&fit=crop",
    bannerImage:
      "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=800&fit=crop",
  },
  {
    name: "Liam Johnson",
    about: "Frontend Developer crafting smooth and responsive web experiences.",
    likes: "89.1K",
    posts: "1,024",
    views: "510.8K",
    profileImage:
      "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&fit=crop",
    bannerImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&fit=crop",
  },
  {
    name: "Sophia Martinez",
    about: "Digital Marketer focused on growth, branding, and analytics.",
    likes: "61.7K",
    posts: "734",
    views: "298.6K",
    profileImage:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&fit=crop",
    bannerImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&fit=crop",
  },
  {
    name: "Ethan Parker",
    about: "Creative Developer blending design and technology.",
    likes: "47.3K",
    posts: "489",
    views: "180.2K",
    profileImage:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&fit=crop",
    bannerImage:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&fit=crop",
  },
];

  
  return (
      <div className=' h-fit w-screen p-5 flex gap-5 '>
      {users.map((user, idx) => {
        return <Cards 
          key={idx}
          name={user.name}
          about={user.about}
          likes={user.likes}
          posts={user.posts}
          views={user.views}
          profileImage={user.profileImage}
          bannerImage={user.bannerImage}
        />
      })}
      </div>
  )
}

export default App
"use client"

interface WindowContentProps {
  type: string
}

export function WindowContent({ type }: WindowContentProps) {
  const getContent = () => {
    switch (type) {
      case "about":
        return (
          <div className="p-8 space-y-6 bg-gradient-to-br from-white/10 to-white/5 min-h-full">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-lg shadow-lg">
                👨‍💻
              </div>
              <h2 className="text-3xl font-bold text-white/95 drop-shadow-sm">About Me</h2>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl shadow-2xl border border-white/20">
                👨‍�
              </div>
              <div className="flex-1 space-y-4">
                <div className="glass rounded-2xl p-6 border border-white/20">
                  <h3 className="text-2xl font-bold text-white/95 mb-2">John Doe</h3>
                  <p className="text-blue-300 font-medium mb-4">Full Stack Developer & Designer</p>
                  <p className="text-white/80 leading-relaxed">
                    Passionate about creating beautiful and functional digital experiences. With over 5 years of
                    experience in web development, I specialize in React, Node.js, and modern web technologies.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass rounded-xl p-4 border border-white/20">
                    <div className="text-2xl mb-2">🚀</div>
                    <div className="text-white/90 font-medium">5+ Years</div>
                    <div className="text-white/70 text-sm">Experience</div>
                  </div>
                  <div className="glass rounded-xl p-4 border border-white/20">
                    <div className="text-2xl mb-2">💼</div>
                    <div className="text-white/90 font-medium">100+</div>
                    <div className="text-white/70 text-sm">Projects</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case "services":
        return (
          <div className="p-8 space-y-6 bg-gradient-to-br from-white/10 to-white/5 min-h-full">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-lg shadow-lg">
                ⚡
              </div>
              <h2 className="text-3xl font-bold text-white/95 drop-shadow-sm">Services</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Web Development", icon: "💻", desc: "Custom websites and web applications", color: "from-blue-500 to-cyan-500" },
                { title: "UI/UX Design", icon: "🎨", desc: "Beautiful and intuitive user interfaces", color: "from-purple-500 to-pink-500" },
                { title: "Mobile Apps", icon: "📱", desc: "Cross-platform mobile applications", color: "from-green-500 to-emerald-500" },
                { title: "Consulting", icon: "💡", desc: "Technical consulting and architecture", color: "from-yellow-500 to-orange-500" },
              ].map((service, index) => (
                <div 
                  key={index} 
                  className="glass rounded-2xl p-6 border border-white/20 hover:bg-white/10 transition-all duration-300 group cursor-pointer hover:scale-105 hover:shadow-2xl"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white/95 mb-2 group-hover:text-white transition-colors">{service.title}</h3>
                  <p className="text-white/70 leading-relaxed group-hover:text-white/80 transition-colors">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case "portfolio":
        return (
          <div className="p-8 space-y-6 bg-gradient-to-br from-white/10 to-white/5 min-h-full">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-lg shadow-lg">
                🎨
              </div>
              <h2 className="text-3xl font-bold text-white/95 drop-shadow-sm">Portfolio</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { name: "E-Commerce Platform", tech: "React, Node.js", color: "from-blue-500 to-purple-600" },
                { name: "Mobile Banking App", tech: "React Native, TypeScript", color: "from-green-500 to-blue-600" },
                { name: "Design System", tech: "Figma, Storybook", color: "from-pink-500 to-orange-600" },
                { name: "Analytics Dashboard", tech: "Next.js, D3.js", color: "from-purple-500 to-indigo-600" }
              ].map((project, index) => (
                <div 
                  key={index} 
                  className="glass rounded-2xl overflow-hidden border border-white/20 hover:bg-white/10 transition-all duration-300 group cursor-pointer hover:scale-105 hover:shadow-2xl"
                >
                  <div className={`h-32 bg-gradient-to-br ${project.color} flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300`}>
                    🎨
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white/95 mb-2 group-hover:text-white transition-colors">{project.name}</h3>
                    <p className="text-white/70 leading-relaxed group-hover:text-white/80 transition-colors">{project.tech}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case "contact":
        return (
          <div className="p-8 space-y-6 bg-gradient-to-br from-white/10 to-white/5 min-h-full">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-lg shadow-lg">
                💬
              </div>
              <h2 className="text-3xl font-bold text-white/95 drop-shadow-sm">Contact Me</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="glass rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white/95 mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-lg shadow-lg">
                        📧
                      </div>
                      <span className="text-white/90">john@example.com</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-lg shadow-lg">
                        📱
                      </div>
                      <span className="text-white/90">+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg shadow-lg">
                        🌐
                      </div>
                      <span className="text-white/90">www.johndoe.com</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="glass rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white/95 mb-4">Send Message</h3>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/15 transition-all backdrop-blur-sm"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/15 transition-all backdrop-blur-sm"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    className="w-full p-4 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-white/15 transition-all backdrop-blur-sm resize-none"
                  />
                  <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl hover:scale-105">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        )

      case "finder":
        return (
          <div className="p-8 space-y-6 bg-gradient-to-br from-white/10 to-white/5 min-h-full">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white text-lg shadow-lg">
                📁
              </div>
              <h2 className="text-3xl font-bold text-white/95 drop-shadow-sm">Finder</h2>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: "Documents", icon: "📄", color: "from-blue-500 to-cyan-500" },
                { name: "Images", icon: "🖼️", color: "from-green-500 to-emerald-500" },
                { name: "Projects", icon: "💼", color: "from-purple-500 to-pink-500" },
                { name: "Downloads", icon: "⬇️", color: "from-orange-500 to-red-500" },
                { name: "Music", icon: "🎵", color: "from-pink-500 to-rose-500" },
                { name: "Videos", icon: "🎬", color: "from-indigo-500 to-purple-500" }
              ].map((folder, index) => (
                <div 
                  key={index} 
                  className="glass rounded-2xl p-6 border border-white/20 hover:bg-white/10 transition-all duration-300 group cursor-pointer hover:scale-105 text-center"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${folder.color} flex items-center justify-center text-2xl mb-3 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {folder.icon}
                  </div>
                  <p className="text-white/90 font-medium group-hover:text-white transition-colors">{folder.name}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case "resume":
        return (
          <div className="p-8 space-y-6 bg-gradient-to-br from-white/10 to-white/5 min-h-full">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white text-lg shadow-lg">
                📋
              </div>
              <h2 className="text-3xl font-bold text-white/95 drop-shadow-sm">Resume</h2>
            </div>
            
            <div className="space-y-6">
              <div className="glass rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white/95 mb-4">Experience</h3>
                <div className="space-y-4">
                  <div className="border-l-2 border-blue-500 pl-4">
                    <h4 className="font-semibold text-white/90">Senior Full Stack Developer</h4>
                    <p className="text-blue-300">Tech Corp • 2021 - Present</p>
                    <p className="text-white/70 text-sm mt-2">Led development of scalable web applications</p>
                  </div>
                  <div className="border-l-2 border-purple-500 pl-4">
                    <h4 className="font-semibold text-white/90">Frontend Developer</h4>
                    <p className="text-purple-300">StartupXYZ • 2019 - 2021</p>
                    <p className="text-white/70 text-sm mt-2">Built responsive user interfaces with React</p>
                  </div>
                </div>
              </div>
              
              <div className="glass rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-bold text-white/95 mb-4">Skills</h3>
                <div className="grid grid-cols-2 gap-4">
                  {["React", "Node.js", "TypeScript", "Python", "Docker", "AWS"].map((skill, index) => (
                    <div key={index} className="bg-white/10 rounded-xl p-3 text-center">
                      <span className="text-white/90 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case "blog":
        return (
          <div className="p-8 space-y-6 bg-gradient-to-br from-white/10 to-white/5 min-h-full">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center text-white text-lg shadow-lg">
                ✍️
              </div>
              <h2 className="text-3xl font-bold text-white/95 drop-shadow-sm">Blog</h2>
            </div>
            
            <div className="space-y-6">
              {[
                { title: "Building Modern Web Apps", date: "Oct 15, 2024", excerpt: "Learn the latest techniques for creating fast, responsive web applications." },
                { title: "The Future of JavaScript", date: "Oct 10, 2024", excerpt: "Exploring upcoming features and trends in the JavaScript ecosystem." },
                { title: "Design Systems at Scale", date: "Oct 5, 2024", excerpt: "How to build and maintain design systems for large organizations." }
              ].map((post, index) => (
                <div key={index} className="glass rounded-2xl p-6 border border-white/20 hover:bg-white/10 transition-all duration-300 cursor-pointer">
                  <h3 className="text-xl font-bold text-white/95 mb-2">{post.title}</h3>
                  <p className="text-blue-300 text-sm mb-3">{post.date}</p>
                  <p className="text-white/70 leading-relaxed">{post.excerpt}</p>
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return (
          <div className="p-8 flex items-center justify-center h-full bg-gradient-to-br from-white/10 to-white/5">
            <div className="text-center glass rounded-2xl p-8 border border-white/20">
              <div className="text-6xl mb-4">📁</div>
              <p className="text-white/90 text-xl font-medium">Content for {type}</p>
              <p className="text-white/60 mt-2">This window type is not yet implemented</p>
            </div>
          </div>
        )
    }
  }

  return <div className="h-full">{getContent()}</div>
}

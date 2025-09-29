"use client"

import { useTheme } from '@/hooks/use-theme'

interface WindowContentProps {
  type: string
}

export function WindowContent({ type }: WindowContentProps) {
  const { theme } = useTheme()
  
  const getContent = () => {
    switch (type) {
      case "about":
        return (
          <div className="p-8 space-y-6 min-h-full transition-colors bg-white dark:bg-gray-800">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-lg shadow-lg">
                👨‍💻
              </div>
              <h2 className="text-3xl font-bold drop-shadow-sm text-gray-900/95 dark:text-white/95">About Me</h2>
            </div>
            
            <div className="flex items-start gap-6">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl shadow-2xl border border-white/20">
                👨‍�
              </div>
              <div className="flex-1 space-y-4">
                <div className="rounded-2xl p-6 border backdrop-blur-sm bg-gray-50/50 border-gray-300/50 dark:bg-gray-700/50 dark:border-gray-600/50">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900/95 dark:text-white/95">John Doe</h3>
                  <p className="text-blue-500 font-medium mb-4">Full Stack Developer & Designer</p>
                  <p className="leading-relaxed text-gray-700/80 dark:text-white/80">
                    Passionate about creating beautiful and functional digital experiences. With over 5 years of
                    experience in web development, I specialize in React, Node.js, and modern web technologies.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl p-4 border backdrop-blur-sm bg-gray-50/50 border-gray-300/50 dark:bg-gray-700/50 dark:border-gray-600/50">
                    <div className="text-2xl mb-2">🚀</div>
                    <div className="font-medium text-gray-900/90 dark:text-white/90">5+ Years</div>
                    <div className="text-sm text-gray-700/70 dark:text-white/70">Experience</div>
                  </div>
                  <div className="rounded-xl p-4 border backdrop-blur-sm bg-gray-50/50 border-gray-300/50 dark:bg-gray-700/50 dark:border-gray-600/50">
                    <div className="text-2xl mb-2">💼</div>
                    <div className="font-medium text-gray-900/90 dark:text-white/90">100+</div>
                    <div className="text-sm text-gray-700/70 dark:text-white/70">Projects</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case "services":
        return (
          <div className="p-8 space-y-6 min-h-full transition-colors bg-white dark:bg-gray-800">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-lg shadow-lg">
                ⚡
              </div>
              <h2 className="text-3xl font-bold drop-shadow-sm text-gray-900/95 dark:text-white/95">Services</h2>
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
                  className="rounded-2xl p-6 border backdrop-blur-sm transition-all duration-300 group cursor-pointer hover:scale-105 hover:shadow-2xl bg-gray-50/50 border-gray-300/50 hover:bg-gray-100/50 dark:bg-gray-700/50 dark:border-gray-600/50 dark:hover:bg-gray-600/50"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 transition-colors text-gray-900/95 group-hover:text-gray-900 dark:text-white/95 dark:group-hover:text-white">{service.title}</h3>
                  <p className="leading-relaxed transition-colors text-gray-700/70 group-hover:text-gray-700/80 dark:text-white/70 dark:group-hover:text-white/80">{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case "portfolio":
        return (
          <div className="p-8 space-y-6 min-h-full transition-colors bg-white dark:bg-gray-800">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white text-lg shadow-lg">
                🎨
              </div>
              <h2 className="text-3xl font-bold drop-shadow-sm text-gray-900/95 dark:text-white/95">Portfolio</h2>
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
                  className="rounded-2xl overflow-hidden border backdrop-blur-sm transition-all duration-300 group cursor-pointer hover:scale-105 hover:shadow-2xl bg-gray-50/50 border-gray-300/50 hover:bg-gray-100/50 dark:bg-gray-700/50 dark:border-gray-600/50 dark:hover:bg-gray-600/50"
                >
                  <div className={`h-32 bg-gradient-to-br ${project.color} flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300`}>
                    🎨
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2 transition-colors text-gray-900/95 group-hover:text-gray-900 dark:text-white/95 dark:group-hover:text-white">{project.name}</h3>
                    <p className="leading-relaxed transition-colors text-gray-700/70 group-hover:text-gray-700/80 dark:text-white/70 dark:group-hover:text-white/80">{project.tech}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case "contact":
        return (
          <div className="p-8 space-y-6 min-h-full transition-colors bg-white dark:bg-gray-800">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white text-lg shadow-lg">
                💬
              </div>
              <h2 className="text-3xl font-bold drop-shadow-sm text-gray-900/95 dark:text-white/95">Contact Me</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="rounded-2xl p-6 border backdrop-blur-sm bg-gray-50/50 border-gray-300/50 dark:bg-gray-700/50 dark:border-gray-600/50">
                  <h3 className="text-xl font-bold mb-4 text-gray-900/95 dark:text-white/95">Get in Touch</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-lg shadow-lg">
                        📧
                      </div>
                      <span className="text-gray-800/90 dark:text-white/90">john@example.com</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-lg shadow-lg">
                        📱
                      </div>
                      <span className="text-gray-800/90 dark:text-white/90">+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg shadow-lg">
                        🌐
                      </div>
                      <span className="text-gray-800/90 dark:text-white/90">www.johndoe.com</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="rounded-2xl p-6 border backdrop-blur-sm bg-gray-50/50 border-gray-300/50 dark:bg-gray-700/50 dark:border-gray-600/50">
                <h3 className="text-xl font-bold mb-4 text-gray-900/95 dark:text-white/95">Send Message</h3>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all backdrop-blur-sm bg-white/50 border-gray-300/50 text-gray-900 placeholder-gray-500 focus:bg-gray-50/50 dark:bg-gray-800/50 dark:border-gray-600/50 dark:text-white dark:placeholder-gray-400 dark:focus:bg-gray-700/50"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all backdrop-blur-sm bg-white/50 border-gray-300/50 text-gray-900 placeholder-gray-500 focus:bg-gray-50/50 dark:bg-gray-800/50 dark:border-gray-600/50 dark:text-white dark:placeholder-gray-400 dark:focus:bg-gray-700/50"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all backdrop-blur-sm resize-none bg-white/50 border-gray-300/50 text-gray-900 placeholder-gray-500 focus:bg-gray-50/50 dark:bg-gray-800/50 dark:border-gray-600/50 dark:text-white dark:placeholder-gray-400 dark:focus:bg-gray-700/50"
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
          <div className="p-8 space-y-6 min-h-full transition-colors bg-white dark:bg-gray-800">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white text-lg shadow-lg">
                📁
              </div>
              <h2 className="text-3xl font-bold drop-shadow-sm text-gray-900/95 dark:text-white/95">Finder</h2>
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
                  className="rounded-2xl p-6 border backdrop-blur-sm transition-all duration-300 group cursor-pointer hover:scale-105 text-center bg-gray-50/50 border-gray-300/50 hover:bg-gray-100/50 dark:bg-gray-700/50 dark:border-gray-600/50 dark:hover:bg-gray-600/50"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${folder.color} flex items-center justify-center text-2xl mb-3 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    {folder.icon}
                  </div>
                  <p className="font-medium transition-colors text-gray-800/90 group-hover:text-gray-900 dark:text-white/90 dark:group-hover:text-white">{folder.name}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case "resume":
        return (
          <div className={`p-8 space-y-6 min-h-full transition-colors ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center text-white text-lg shadow-lg">
                📋
              </div>
              <h2 className={`text-3xl font-bold drop-shadow-sm ${
                theme === 'dark' ? 'text-white/95' : 'text-gray-900/95'
              }`}>Resume</h2>
            </div>
            
            <div className="space-y-6">
              <div className={`rounded-2xl p-6 border backdrop-blur-sm ${
                theme === 'dark' 
                  ? 'bg-gray-700/50 border-gray-600/50' 
                  : 'bg-gray-50/50 border-gray-300/50'
              }`}>
                <h3 className={`text-xl font-bold mb-4 ${
                  theme === 'dark' ? 'text-white/95' : 'text-gray-900/95'
                }`}>Experience</h3>
                <div className="space-y-4">
                  <div className="border-l-2 border-blue-500 pl-4">
                    <h4 className={`font-semibold ${
                      theme === 'dark' ? 'text-white/90' : 'text-gray-800/90'
                    }`}>Senior Full Stack Developer</h4>
                    <p className="text-blue-500">Tech Corp • 2021 - Present</p>
                    <p className={`text-sm mt-2 ${
                      theme === 'dark' ? 'text-white/70' : 'text-gray-700/70'
                    }`}>Led development of scalable web applications</p>
                  </div>
                  <div className="border-l-2 border-purple-500 pl-4">
                    <h4 className={`font-semibold ${
                      theme === 'dark' ? 'text-white/90' : 'text-gray-800/90'
                    }`}>Frontend Developer</h4>
                    <p className="text-purple-500">StartupXYZ • 2019 - 2021</p>
                    <p className={`text-sm mt-2 ${
                      theme === 'dark' ? 'text-white/70' : 'text-gray-700/70'
                    }`}>Built responsive user interfaces with React</p>
                  </div>
                </div>
              </div>
              
              <div className={`rounded-2xl p-6 border backdrop-blur-sm ${
                theme === 'dark' 
                  ? 'bg-gray-700/50 border-gray-600/50' 
                  : 'bg-gray-50/50 border-gray-300/50'
              }`}>
                <h3 className={`text-xl font-bold mb-4 ${
                  theme === 'dark' ? 'text-white/95' : 'text-gray-900/95'
                }`}>Skills</h3>
                <div className="grid grid-cols-2 gap-4">
                  {["React", "Node.js", "TypeScript", "Python", "Docker", "AWS"].map((skill, index) => (
                    <div key={index} className={`rounded-xl p-3 text-center ${
                      theme === 'dark' ? 'bg-gray-600/50' : 'bg-white/50'
                    }`}>
                      <span className={`font-medium ${
                        theme === 'dark' ? 'text-white/90' : 'text-gray-800/90'
                      }`}>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case "blog":
        return (
          <div className={`p-8 space-y-6 min-h-full transition-colors ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center text-white text-lg shadow-lg">
                ✍️
              </div>
              <h2 className={`text-3xl font-bold drop-shadow-sm ${
                theme === 'dark' ? 'text-white/95' : 'text-gray-900/95'
              }`}>Blog</h2>
            </div>
            
            <div className="space-y-6">
              {[
                { title: "Building Modern Web Apps", date: "Oct 15, 2024", excerpt: "Learn the latest techniques for creating fast, responsive web applications." },
                { title: "The Future of JavaScript", date: "Oct 10, 2024", excerpt: "Exploring upcoming features and trends in the JavaScript ecosystem." },
                { title: "Design Systems at Scale", date: "Oct 5, 2024", excerpt: "How to build and maintain design systems for large organizations." }
              ].map((post, index) => (
                <div key={index} className={`rounded-2xl p-6 border backdrop-blur-sm hover:bg-opacity-80 transition-all duration-300 cursor-pointer ${
                  theme === 'dark' 
                    ? 'bg-gray-700/50 border-gray-600/50 hover:bg-gray-600/50' 
                    : 'bg-gray-50/50 border-gray-300/50 hover:bg-gray-100/50'
                }`}>
                  <h3 className={`text-xl font-bold mb-2 ${
                    theme === 'dark' ? 'text-white/95' : 'text-gray-900/95'
                  }`}>{post.title}</h3>
                  <p className="text-blue-500 text-sm mb-3">{post.date}</p>
                  <p className={`leading-relaxed ${
                    theme === 'dark' ? 'text-white/70' : 'text-gray-700/70'
                  }`}>{post.excerpt}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case "calculator":
        return (
          <div className={`p-8 min-h-full transition-colors ${
            theme === 'dark' ? 'bg-gray-800' : 'bg-white'
          }`}>
            <div className="max-w-xs mx-auto">
              <div className={`rounded-2xl p-6 border backdrop-blur-sm ${
                theme === 'dark' 
                  ? 'bg-gray-700/50 border-gray-600/50' 
                  : 'bg-gray-50/50 border-gray-300/50'
              }`}>
                <div className={`mb-4 p-4 rounded-xl text-right text-3xl font-mono ${
                  theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
                }`}>
                  0
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '='].map((btn, index) => (
                    <button
                      key={index}
                      className={`
                        h-12 rounded-xl font-semibold transition-all duration-200 hover:scale-105
                        ${btn === '0' ? 'col-span-2' : ''}
                        ${['÷', '×', '−', '+', '='].includes(btn) 
                          ? 'bg-orange-500 hover:bg-orange-600 text-white' 
                          : ['C', '±', '%'].includes(btn)
                            ? (theme === 'dark' ? 'bg-gray-600 hover:bg-gray-500 text-white' : 'bg-gray-300 hover:bg-gray-400 text-gray-900')
                            : (theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900')
                        }
                      `}
                    >
                      {btn}
                    </button>
                  ))}
                </div>
              </div>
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

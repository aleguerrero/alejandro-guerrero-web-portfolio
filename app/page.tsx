import Loader from "./components/Loader"
import Project from "./components/Project"
import ProjectMobile from "./components/ProjectMobile"
import { projects } from "./data/projects"

export default function Home() {
  return (
    <main className="w-full flex justify-center">
      <Loader />
      <div className="w-8/9">
          {projects.map((p) => (
            <div key={p.id}>
              <div className="hidden min-[769px]:block">
                <Project projectProp={p} />
              </div>
              <div className="min-[769px]:hidden">
                <ProjectMobile projectProp={p} />
              </div>
            </div>
          ))}
      </div>
    </main>
  )
}

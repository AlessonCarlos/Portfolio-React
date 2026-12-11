function Home() {
  return (
    <main className="bg-slate-900 text-white min-h-screen">

      
      <section  className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between px-4 sm:px-6 py-16 sm:py-20 gap-10">

        
        <div className="max-w-xl text-center lg:text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-2">
            Alesson Carlos
          </h1>

          <h2 className="text-2xl sm:text-3xl text-sky-400 mb-6">
            Desenvolvedor FullStack
          </h2>

          <p className="text-gray-300 text-base sm:text-lg mb-6 sm:mb-8">
            Meu sonho é usar a tecnologia para desenvolver novas soluções e
            experiências que proporcionem impactos positivos na vida das
            pessoas.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <a
              href="https://github.com/AlessonCarlos"
              className="bg-sky-500 px-6 py-2 rounded-md font-semibold hover:bg-sky-600 transition w-full sm:w-auto text-center"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/alessoncarlos/"
              className="bg-sky-500 px-6 py-2 rounded-md font-semibold hover:bg-sky-600 transition w-full sm:w-auto text-center"
            >
              LinkedIn
            </a>
          </div>
        </div>

        
        <div className="w-full lg:w-1/2 flex justify-center">
          <img
            src="/images/avatar-sem-fundo.png"
            alt="dev"
            className="animate-float w-48 sm:w-60 lg:w-80"
          />
        </div>

      </section>

      
      <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 flex flex-col lg:flex-row items-center gap-8 lg:gap-12">

        <img
          src="/images/about-image.png"
          alt="perfil"
          className="w-40 h-40 sm:w-60 sm:h-60 rounded-full object-cover mx-auto lg:mx-0"
        />

        <div className="bg-slate-800 p-6 sm:p-8 rounded-xl text-center lg:text-left">
          <h2 className="text-xl sm:text-2xl text-sky-400 mb-4">
            Sobre mim
          </h2>

          <p className="text-gray-300 text-sm sm:text-base">
            Sou desenvolvedor em início de carreira, formado em Análise e
            Desenvolvimento de Sistemas, com base em Java, orientação a objetos
            e Spring Boot no back-end, e TypeScript, JavaScript e noções de
            Angular no front-end. Tenho projetos com APIs REST documentadas,
            validação de dados, banco de dados relacional e deploy em nuvem
            (AWS).
          </p>

          <p className="text-gray-300 text-sm sm:text-base mt-4">
            A formação complementar em Teste de Software/QA me dá foco em
            qualidade: casos de teste, BDD/Gherkin e automação com Playwright.
            Também estou me desenvolvendo em Salesforce. Trabalho com Git e
            metodologias ágeis e busco crescer em um time multidisciplinar.
          </p>
        </div>

      </section>

    </main>
  );
}

export default Home;
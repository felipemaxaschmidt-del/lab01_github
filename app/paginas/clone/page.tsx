import React from 'react';

const GitClone = () => {
  const sections = [
    {
      title: "1. Baixar o Projeto",
      steps: [
        { desc: "Clonar o repositório", cmd: 'git clone "url do repositorio" "nome do projeto"' },
        { desc: "Entrar na pasta do projeto", cmd: "cd /nome do projeto" },
        { desc: "Instalar as dependências", cmd: "npm install" }
      ]
    },
    {
      title: "2. Configurar Repositório",
      steps: [
        { desc: "Criar o repositório no github.com", cmd: "# Ação manual no navegador" },
        { desc: "Iniciar o git no projeto", cmd: "git init" },
        { desc: "Verificar o repositório remoto", cmd: "git remote -v" },
        { desc: "Remover o repositório remoto (se necessário)", cmd: "git remote remove origin" },
        { desc: "Adicionar o repositório particular", cmd: 'git remote add origin "url do repositorio"' },
        { desc: "Forçar a branch main", cmd: "git branch -M main" }
      ]
    },
    {
      title: "3. Enviar Arquivos",
      steps: [
        { desc: "Empacotar os arquivos", cmd: "git add ." },
        { desc: "Criar a versão do commit", cmd: 'git commit -m "versao 1"' },
        { desc: "Enviar os arquivos para o GitHub", cmd: "git push -u origin main" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 border-b border-gray-200 pb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Tutorial Git & GitHub</h1>
          <p className="text-gray-500 text-lg">Guia prático para clonagem, configuração e deploy de repositórios.</p>
        </header>

        <div className="space-y-16">
          {sections.map((section, idx) => (
            <section key={idx} className="relative">
              <h2 className="text-2xl font-bold mb-6 text-[#002855] flex items-center gap-2">
                <span className="bg-[#002855] text-white rounded-md px-2 py-1 text-sm">Passo</span>
                {section.title}
              </h2>
              
              <div className="grid gap-6">
                {section.steps.map((step, sIdx) => (
                  <div key={sIdx} className="bg-gray-50 rounded-xl p-5 border border-gray-100 shadow-sm transition-all hover:shadow-md">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <p className="font-medium text-gray-700">{step.desc}</p>
                      <button className="bg-[#002855] hover:bg-[#001a38] text-white font-semibold py-2 px-6 rounded-lg transition-colors text-sm self-start md:self-center">
                        Copiar
                      </button>
                    </div>
                    
                    <div className="mt-4 bg-black rounded-lg p-4 overflow-x-auto border border-gray-800">
                      <code className="text-white font-mono text-sm leading-relaxed">
                        <span className="text-green-400 mr-2">$</span>
                        {step.cmd}
                      </code>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-20 py-10 border-t border-gray-100 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} - Documentação de Desenvolvimento
        </footer>
      </div>
    </div>
  );
};

export default GitClone;


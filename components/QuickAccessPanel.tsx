import React, { useState } from 'react';

interface QuickLinkCardProps {
    title: string;
    description: string;
    icon: string;
    url: string;
    colorClass: string;
}

const QuickLinkCard: React.FC<QuickLinkCardProps> = ({ title, description, icon, url, colorClass }) => (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`quick-link-card flex flex-col items-center text-center bg-white rounded-2xl p-6 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl border-l-4 ${colorClass}`}>
        <div className="quick-link-icon text-5xl mb-4">{icon}</div>
        <h3 className="quick-link-title text-lg font-bold text-gray-800 mb-1">{title}</h3>
        <p className="quick-link-desc text-sm text-gray-500">{description}</p>
    </a>
);

const LINK_SECTIONS = [
    {
        title: "🛠️ Ferramentas de Estudo",
        colorClass: "border-amber-500",
        links: [
            { title: "Microsoft Word", description: "Crie e edite documentos de texto", icon: "📄", url: "https://office.live.com/start/Word.aspx" },
            { title: "Microsoft PowerPoint", description: "Elabore apresentações incríveis", icon: "📊", url: "https://office.live.com/start/PowerPoint.aspx" },
            { title: "Google Drive", description: "Armazene e organize seus arquivos", icon: "📁", url: "https://drive.google.com/" },
            { title: "Modelos ABNT", description: "Modelos editáveis para trabalhos", icon: "✍️", url: "https://www.normas-abnt.org/modelos-de-trabalhos/" }
        ]
    },
    {
        title: "📺 Canais de TV",
        colorClass: "border-blue-500",
        links: [
            { title: "Rádio e TV Justiça", description: "Canal oficial da TV Justiça", icon: "📺", url: "https://radioetvjustica.jus.br/" },
            { title: "TV Canção Nova", description: "Programação católica 24h ao vivo", icon: "📺", url: "https://www.youtube.com/watch?v=n2_SDBST93A" },
            { title: "TV Século XXI", description: "Conteúdo educativo ao vivo", icon: "📺", url: "https://portalasj.com.br/ao-vivo/" },
            { title: "Canal Saúde Fiocruz", description: "Saúde e educação", icon: "📺", url: "https://www.canalsaude.fiocruz.br/channels/50" },
            { title: "TV Cultura", description: "Programação ao vivo", icon: "📺", url: "https://cultura.uol.com.br/aovivo/" },
            { title: "TV Imaculada", description: "Conteúdo religioso católico", icon: "📺", url: "https://www.youtube.com/user/tvimaculadaconceicao" },
        ]
    },
    {
        title: "🎓 Cursos Online",
        colorClass: "border-emerald-500",
        links: [
            { title: "Curso de Violão", description: "Aprenda a tocar violão do zero", icon: "🎸", url: "https://www.youtube.com/results?search_query=curso+violao+completo" },
            { title: "Curso de Informática", description: "Fundamentos de computação", icon: "💻", url: "https://www.youtube.com/results?search_query=curso+informatica+completo" },
            { title: "Curso de Culinária", description: "Receitas e técnicas culinárias", icon: "👨‍🍳", url: "https://www.youtube.com/results?search_query=curso+culinaria+completo" },
            { title: "Educação Empreendedora", description: "Sebrae para estudantes", icon: "💼", url: "https://sebrae.com.br/sites/PortalSebrae/educacaoempreendedora/estudantes" },
            { title: "Sebrae Play", description: "Cursos gratuitos online", icon: "📚", url: "https://sebraeplay.com.br/cursos" },
        ]
    },
    {
        title: "🌐 Sites Úteis",
        colorClass: "border-violet-500",
        links: [
            { title: "Site TV Justiça", description: "Conselho Nacional de Justiça", icon: "⚖️", url: "https://www.cnj.jus.br/" },
            { title: "Site Sebrae", description: "Portal do empreendedor", icon: "🏢", url: "https://www.sebrae.com.br/" },
            { title: "Site Fiocruz", description: "Fundação Oswaldo Cruz", icon: "🏥", url: "https://portal.fiocruz.br/" },
            { title: "Revista O Milite", description: "Acervo completo da revista", icon: "📖", url: "https://materiais.miliciadaimaculada.org.br/acervo-revista-o-milite" },
            { title: "Minha Faculdade/Escola", description: "Portal educacional (personalize)", icon: "🎓", url: "https://www.gov.br/mec/pt-br" },
        ]
    }
];

const CollapsibleSection: React.FC<{ section: typeof LINK_SECTIONS[0], defaultOpen?: boolean }> = ({ section, defaultOpen = true }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="content-card bg-white rounded-2xl p-6 sm:p-8 shadow-xl">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left focus:outline-none"
                aria-expanded={isOpen}
            >
                <h2 className="section-title text-2xl font-bold text-gray-800">{section.title}</h2>
                <span className="text-2xl text-indigo-500 transform transition-transform duration-300" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    ▲
                </span>
            </button>
            {isOpen && (
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {section.links.map(link => (
                        <QuickLinkCard key={link.title} {...link} colorClass={section.colorClass} />
                    ))}
                </div>
            )}
        </div>
    );
};


export const QuickAccessPanel: React.FC = () => {
    return (
        <div className="space-y-8">
            {LINK_SECTIONS.map((section, index) => (
                <CollapsibleSection key={section.title} section={section} defaultOpen={index === 0} />
            ))}
        </div>
    );
};
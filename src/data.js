import { create } from "zustand";

export const Menu = [
    { name: 'Documentation', 
        children: [
            'Instalation',
            'Confige',
            'Auther',
        ],
     },
    { name: 'Grid', 
        children: [
        'Alert',
        'Bouton',
        'Recherche',
        ],
    },
    { name: 'Navigation', 
        children: [
            'Breadcumb',
            'Footer',
            'Navbar',
            'Pagination',
            'Sidebar',
            'Sidenav',
        ],
    },
    {
        name: 'Composants',
        children: [
        'Accordéon',
        'Alert',
        'Bouton',
        'Badge/tage',
        'Calendrier',
        'Carrousel',
        'Carte',
        'Modal',
        'insignes',
        'Menus déroulants',
        'Progress bar',
        ],
    },
    { name: 'Page complet', 
        children: [
        'Alert',
        'Bouton',
        'Recherche',
        'Carte',
        'Modal',
        'Menus déroulants',
        'Barre de navigation',
        ],
     },
    { name: 'Formes', 
        children: [
            'Overview',
            'Autocomplete',
            ' File',
            'Input Fields',
            'Input group',
            'select',
            'dataTimepick',
            'Searche',
            'Validation',

        ],
    },
    { name: 'Data', 
        children: [
            'Charts',
            'Tables',
            ' Datatables',
        ],
    },
    { name: 'Template', 
        children: [
            'Dasbord',
            'page white',
            'Error 404',
            'login',
            'Register',
            'Forgot password',
        ],
    },

    { name: 'Icône', children: [] },
    { name: 'About', children: [] },
];

export const Composants = [
    {
        Alert: [
           {  
                name: 'Alert', 
                description: 'Un composant pour afficher des messages d\'alerte ou de notification à l\'utilisateur.', 
                category: 'Composants',
                explication: 'Souhaites-tu que je t’aide à afficher aussi la description et la catégorie dans une fiche stylisée ? Je peux te proposer une version Tailwind avec badges et icônes si tu veux.',
                view : (<button className=" bouton text-white font-medium py-2 px-6 rounded-md transition-colors" onClick={()=>alert("hello")}> mama </button>),
                codeSnippet: [
                    { HTML: `<button className=" bouton text-white font-medium py-2 px-6 rounded-md transition-colors"> mama </button>` },
                    { REACT: `/* Code React ts mety */`},
                    { VUE: `/* Code Vue */`},
                    { ANGULAR: `/* Code Angular */`}
                ],
                simple_description: 'Voici une simple description',
         autre : [
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                ],

            },
        ]
    },
    {
        Accedeon: [
            { 
                name: 'Alert', 
                description: 'Un composant pour afficher des messages d\'alerte ou de notification à l\'utilisateur.', 
                category: 'Composants',
                explication: 'Souhaites-tu que je t’aide à afficher aussi la description et la catégorie dans une fiche stylisée ? Je peux te proposer une version Tailwind avec badges et icônes si tu veux.',
                view : (<button className=" bouton text-white font-medium py-2 px-6 rounded-md transition-colors" onClick={()=>alert("hello")}> mama </button>),
                codeSnippet: [
                    { HTML: `<button className=" bouton text-white font-medium py-2 px-6 rounded-md transition-colors"> mama </button>` },
                    { REACT: `/* Code React ts mety */`},
                    { VUE: `/* Code Vue */`},
                    { ANGULAR: `/* Code Angular */`}
                ],
                simple_description: 'Voici une simple description',
                autre : [
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                ],

            },
        ]
    },
    {
        boutton: [
            { 
                name: 'Alert', 
                description: 'Un composant pour afficher des messages d\'alerte ou de notification à l\'utilisateur.', 
                category: 'Composants',
                explication: 'Souhaites-tu que je t’aide à afficher aussi la description et la catégorie dans une fiche stylisée ? Je peux te proposer une version Tailwind avec badges et icônes si tu veux.',
                view : (<button className=" bouton text-white font-medium py-2 px-6 rounded-md transition-colors" onClick={()=>alert("hello")}> mama </button>),
                codeSnippet: [
                    { HTML: `<button className=" bouton text-white font-medium py-2 px-6 rounded-md transition-colors"> mama </button>` },
                    { REACT: `/* Code React ts mety */`},
                    { VUE: `/* Code Vue */`},
                    { ANGULAR: `/* Code Angular */`}
                ],
                simple_description: 'Voici une simple description',
                autre : [
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                ],

            },
        ]
    },
    {
        cart: [
            { 
                name: 'Alert', 
                description: 'Un composant pour afficher des messages d\'alerte ou de notification à l\'utilisateur.', 
                category: 'Composants',
                explication: 'Souhaites-tu que je t’aide à afficher aussi la description et la catégorie dans une fiche stylisée ? Je peux te proposer une version Tailwind avec badges et icônes si tu veux.',
                view : (<button className=" bouton text-white font-medium py-2 px-6 rounded-md transition-colors" onClick={()=>alert("hello")}> mama </button>),
                codeSnippet: [
                    { HTML: `<button className=" bouton text-white font-medium py-2 px-6 rounded-md transition-colors"> mama </button>` },
                    { REACT: `/* Code React tsy mety */`},
                    { VUE: `/* Code Vue */`},
                    { ANGULAR: `/* Code Angular */`}
                ],
                simple_description: 'Voici une simple description',
                autre : [
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                    {
                        titre: 'Titre composasant',
                        description: 'description composant',
                        view : `</div> </h1> Hello world </h1></div>`,
                        codeSnippet: [
                            { HTML: `/* Mobile Menu Button */
                            <div className="p-4">
                                {collapsed && (
                                <button onClick={toggleSidebar} className="block hidden p-1 rounded hover:bg-gray-800">
                                    {collapsed ? <ChevronRight /> : <ChevronLeft />}
                                </button>
                                )}
                            </div>
                            </div>`},
                                { REACT: `/* Code React */`},
                                { VUE: `/* Code Vue */`},
                                { ANGULAR: `/* Code Angular */`}
                        ],
                        recomandation : 'Juste une recomandation',
                    },
                ],

            },
        ]
    },
];

const Table = [
    {
        Alert: [
            {
                name: 'Alert',
                code : [
                    {HTML: 'code HTML'},
                    {Vue: 'code vue'},
                ],
                autre : [
                    {titre: 'Titre code'},
                    {description: 'Description code'},
                    {
                        code : [
                            {HTML: 'code HTML'},
                            {Vue: 'code vue'},
                        ],
                    }
                ]
            }
        ]  
    }
    
]
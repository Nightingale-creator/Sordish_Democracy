const tooltipList = [{
    searchString: "PFJP",
    explanationText: "<img src=img/pfjp.png> The People's Freedom and Justice Party, our Reformist Democratic Party."
},
  {
    searchString: "SLP",
    explanationText: "<img src=img/slp.png> The Sordish Laissez-Faire Party, the Party of industrial interests."
},

               
  {
    searchString: "WPB",
    explanationText: "<img src=img/wpb.png> The Workers' Party of Bludia, the Party of Bludish People."
},      
 
  {
    searchString: "NFP",
    explanationText: "<img src=img/nfp.png> The National Front Party, the most despicable Party of Racist interests."
},              

       
  {
    searchString: "CPS",
    explanationText: "<img src=img/cps.png> The Communist Party of Sordland,the catch-all Party of the Left to Far Left."
},              

{
    searchString: "PPS",
    explanationText: "<img src=img/pps.png> The People's Party of Sordland,the Reformed Party of the Left."
},            
      
  {
    searchString: "USP",
    explanationText: "<img src=img/usp.png> The United Sordland Party, the big-tent Establishment Party of the Republic."
},                

{
    searchString: "Arcasia",
    explanationText: "<img src=img/Flags/arcasia.png> The Republic of Arcasia, the leading superpower of the capitalist west."
},           

    {
    searchString: "Contana",
    explanationText: "<img src=img/Flags/fsruc.png> The Federated Soviet Republics of United Contana, the communist superpower of the east."
},           

     {
    searchString: "Sordland",
    explanationText: "<img src=img/Flags/sordlandflag.jpeg> The Republic of Sordland, our proud republican nation."
},           

    {
    searchString: "Lespia",
    explanationText: "<img src=img/Flags/lespia.jpeg> The Republic of Lespia, the West-Aligned nation to our south."
},           

    {
    searchString: "Rizia",
    explanationText: "<img src=img/Flags/rizia.png> The Kingdom of Rizia, a semi-constituitional monarchy aligned with Rumburg."
},
    {
    searchString: "Valgsland",
    explanationText: "<img src=img/Flags/valgsland.jpeg> The Democratic Republic of Valgsland, a socialist republic aligned with the east."
},           

     {
    searchString: "Rumburg",
    explanationText: "<img src=img/Flags/rumburg.png> The Kingdom of Rumburg, the most dangerous threat to our country."
},           

    {
    searchString: "Agnolia",
    explanationText: "<img src=img/Flags/agnolia.png> The Republic of Agnolia, our brotherly nation to the north."
},           

    {
    searchString: "ATO",
    explanationText: "<img src=img/Flags/ato.jpeg> The Arcasian Treaty Organisation, the military alliance of the capitalist West."
},           

    {
    searchString: "CSP",
    explanationText: "<img src=img/Flags/csp.png> The Contanan Security Pact, the military alliance of the communist East."
},           

     {
    searchString: "Nargis",
    explanationText: "<img src=img/Flags/nargis.jpeg> The Region of Nargis."
},           

    {
    searchString: "Agnland",
    explanationText: "<img src=img/Flags/agnland.jpeg> The Region of Agnolia."
},           

     {
    searchString: "Wehlen",
    explanationText: "<img src=img/Flags/wehlen.png> The Republic of Wehlen, An Authoritarian republic to our south-west."
},           

    {
    searchString: "Bergia",
    explanationText: "<img src=img/Flags/bergia.jpeg> The Bludish Region of Bergia."
},           

     {
    searchString: "Lorren",
    explanationText: "<img src=img/Flags/lorren.jpeg> The Region of Lorren."
},           

    {
    searchString: "Gruni",
    explanationText: "<img src=img/Flags/gruni.jpeg> The Region of Gruni."
},           

    {
    searchString: "Gelsland",
    explanationText: "<img src=img/Flags/gelsland.jpeg> The Region of Gelsland."
},           

    {
    searchString: "Holsord",
    explanationText: "<img src=img/greaterholsord.jpeg> The Region of Greater Holsord, containing our capital city."
},           
                     
    ];


const colourList = [{
    
    word: "PFJP",
        style: "color: #24d1f0; font-weight: bold;",
    },
{
        word: "SLP",
        style: "color: #69A2BE; font-weight: bold;",
},
                    {
    word: "CPS",
        style: "color: #8B0000; font-weight: bold;",
    },
                                 
                    {
    word: "PPS",
        style: "color: #8B0000; font-weight: bold;",
    },
                    
{
        word: "USP",
        style: "color: #811aa3; font-weight: bold;",
},
                    {
    word: "WPB",
        style: "color: #D5AC27; font-weight: bold;",
    },
{
        word: "NFP",
        style: "color: #954B00; font-weight: bold;",
},
                    {
            word: "ATO",
        style: "color: #69A2BE; font-weight: bold;",
},
                    {
    word: "CSP",
        style: "color: #8B0000; font-weight: bold;",
    },
                                 
                    {
    word: "Gelsland",
        style: "color: #8B0000; font-weight: bold;",
    },
                    
{
        word: "Holsord",
        style: "color: #811aa3; font-weight: bold;",
},
                    {
    word: "Arcasia",
        style: "color: #D5AC27; font-weight: bold;",
    },
{
        word: "Contana",
        style: "color: #954B00; font-weight: bold;",
},

                    { 
                        word: "Agnolia",
        style: "color: #69A2BE; font-weight: bold;",
},
                    {
    word: "Wehlen",
        style: "color: #8B0000; font-weight: bold;",
    },
                                 
                    {
    word: "Lespia",
        style: "color: #8B0000; font-weight: bold;",
    },
                    
{
        word: "Valgsland",
        style: "color: #811aa3; font-weight: bold;",
},
                    {
    word: "Rumburg",
        style: "color: #D5AC27; font-weight: bold;",
    },
{
        word: "Rizia",
        style: "color: #954B00; font-weight: bold;",
},

                    {   word: "Sordland",
        style: "color: #69A2BE; font-weight: bold;",
},
                    {
    word: "Gruni",
        style: "color: #8B0000; font-weight: bold;",
    },
                                 
                    {
    word: "Lorren",
        style: "color: #8B0000; font-weight: bold;",
    },
                    
{
        word: "Nargis",
        style: "color: #811aa3; font-weight: bold;",
},
                    {
    word: "Agnland",
        style: "color: #D5AC27; font-weight: bold;",
    },
{
        word: "Bergia",
        style: "color: #954B00; font-weight: bold;",
},
];
        
    


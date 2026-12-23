/* deck: the slide fills the screen and nothing else shows. The core already does this; the engine adds the language key. */
if(Presgen.langs.length>1)Presgen.keys({l:()=>Presgen.setLang(Presgen.langs[(Presgen.langs.indexOf(Presgen.lang)+1)%Presgen.langs.length])});

/* Cenários ilustrados dos casos comuns antigos (imagens em assets/casos/<caso>_loc_<local>.webp, 1440x920).
   Trocam o desenho feito no código e reposicionam as provas nas superfícies livres de cada cena.
   Carrega depois de todos os arquivos de arte dos casos. */
(function(){
const IM=(c,l)=>'<image href="assets/casos/'+c+'_loc_'+l+'.webp?v=1" width=360 height=230 preserveAspectRatio="xMidYMid slice" />';
const H={
'c0:closet':{rag:[165,140,.28]},
'c0:hall':{lock:[60,150,.2],plant:[308,148,.24]},
'c0:office':{keybox:[150,130,.22],receipt:[215,132,.2]},
'c1:copa':{intercom:[135,145,.2],neutralizer:[205,147,.18]},
'c1:lab':{poison_vial:[118,143,.2],keycard:[170,145,.18],coffee_mug:[225,146,.18]},
'c1:office':{tea_cup:[175,142,.2],old_book:[215,143,.18],note_fragment:[255,142,.2]},
'c2:back':{keylog:[100,132,.22],cue_log:[155,134,.2]},
'c2:office':{safe_report:[155,136,.2],contract:[205,137,.2],bouquet:[255,140,.18]},
'c3:ctrl':{plclog:[165,136,.22],padlock:[235,142,.16]},
'c3:office':{labels:[140,134,.22],ledger:[185,138,.18],sale:[225,138,.2],orchid:[262,136,.18]},
'c3:tanks':{sensor:[152,142,.15],breaker:[190,144,.15],glass:[226,144,.15]},
'c4:cold':{ring:[135,198,.18],bottle:[235,200,.2],panel:[60,196,.18],frost:[286,160,.2]},
'c4:med':{drugs:[45,154,.18],visit:[88,156,.18],cert:[132,156,.17]},
'c5:beco':{alleycam:[150,60,.18],glove:[180,196,.2],cig:[240,198,.16]},
'c5:ferro':{gatelog:[182,128,.2],phone:[50,194,.17],keyreceipt:[292,198,.17]},
'c5:seg':{remote:[130,134,.22],ticket:[185,138,.18],mug:[235,141,.14]},
'c6:atelie':{celular:[140,138,.16],registro_atelie:[185,136,.19],pincel_lixo:[225,138,.15],cam_atelie:[296,56,.15]},
'c6:deposito':{guia_transporte:[180,148,.24]},
'c7:casa':{celvo:[150,161,.15],ligacao:[186,163,.14],comprov:[222,161,.14],jogo:[70,132,.2],agendav:[110,134,.14],tigela:[300,200,.18]},
'c7:cellfix':{chips:[130,160,.17],notebook:[190,158,.2],campainha:[270,100,.14],ingresso:[215,100,.12],telas:[320,200,.18]},
'c7:marcio':{celm:[150,157,.17],pix:[200,157,.17],mochila:[330,196,.2]},
'c7:salao':{ordem:[150,163,.17],clientes:[190,165,.17],esmalte:[226,166,.12]}};
Object.keys(H).forEach(k=>{const [c,l]=k.split(':');SCN[k]={b:IM(c,l),h:H[k]}});
})();

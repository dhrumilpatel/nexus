// NEXUS — Sector Pyramid Configurations
// To add a sector: add one object here, add pill label to app/nav.js SEC_LABELS.
// To add a ticker to a layer: add the key to the stocks array. Key must exist in stocks.js.
// Layer order: top = end applications, bottom = raw materials/upstream (mark bottom with up:true).

const PYRAMIDS={
  AI:{type:'pyramid',label_full:'AI SUPPLY CHAIN',layers:[
    {id:'apps',name:'Applications & Agents',theme:'Platform lock-in · Vertical AI · Agent frameworks',stocks:['PLTR','CRM','NOW','CRWV','DELL'],w:68},
    {id:'llms',name:'Large Language Models',theme:'Model commoditization · Hyperscaler dominance · Training cost moat',stocks:['GOOGL','META','MSFT','AMZN'],w:80},
    {id:'compute',name:'Compute',theme:'GPU monopoly · Custom silicon race · HBM memory supercycle',stocks:['NVDA','AMD','AVGO','TSM','MU','ARM'],w:88},
    {id:'network',name:'Network Infrastructure',theme:'Bandwidth explosion · Optical interconnect · East-West traffic',stocks:['ANET','MRVL','CIEN','CRDO'],w:92},
    {id:'power',name:'Power & Cooling',theme:'Energy demand crisis · Grid capacity · AI power density',stocks:['VRT','ETN','CEG','VST','MPWR'],w:95},
    {id:'storage',name:'Storage & Real Estate',theme:'AI training data explosion · Edge storage · Datacenter density',stocks:['STX','WDC','SNDK','EQIX','DLR'],w:97},
    {id:'upstream',name:'Upstream Inputs',theme:'Equipment monopolies · Export controls · Advanced wafer supply',stocks:['ASML','AMAT','LRCX','KLAC','ENTG','AMKR'],w:100,up:true},
  ]},

  SPACE:{type:'pyramid',label_full:'SPACE SUPPLY CHAIN',layers:[
    {id:'launch',name:'Launch',theme:'Reusable launch · cadence · cost to orbit · rideshare demand',stocks:['RKLB','FLY'],w:70},
    {id:'satcom',name:'Satellite Communications',theme:'Constellations · spectrum · direct-to-device · backhaul',stocks:['VSAT','GSAT','SATS','IRDM','ASTS','TSAT'],w:76},
    {id:'eartheo',name:'Earth Observation',theme:'Tasking · analytics · defense & commercial sensing',stocks:['SATL','PL','SPIR','BKSY'],w:82},
    {id:'explore',name:'Space Exploration',theme:'Cislunar logistics · landers · science & robotics',stocks:['LUNR'],w:88},
    {id:'infra',name:'Infrastructure & Manufacturing',theme:'Structures · modules · in-space services & tooling',stocks:['MDA','RDW','SIDU','VOYG'],w:94},
    {id:'components',name:'Components & Support',theme:'Ground networks · specialty avionics · satellite ground segment',stocks:['GILT','CW'],w:100,up:true},
  ]},

  QUANTUM:{type:'pyramid',label_full:'QUANTUM COMPUTING + QUANTUM-SAFE',layers:[
    {id:'compute',name:'Quantum computing',theme:'Trapped ion · superconducting · annealing hardware',stocks:['IONQ','RGTI','QBTS'],w:72},
    {id:'qsafe',name:'Quantum-safe',theme:'IBM post-quantum cryptography · NET quantum-safe networks · NXPI embedded hardware · BTQ quantum-resistant blockchain · LAES post-quantum chips · ARQQ quantum-safe encryption · QNC quantum RNGs',stocks:['IBM','NET','NXPI','BTQ','LAES','ARQQ','QNC'],w:100},
  ]},

  PHOTONIC:{type:'pyramid',label_full:'PHOTONICS ECOSYSTEM',layers:[
    {id:'lasers',name:'Lasers',theme:'Datacom and industrial lasers',stocks:['LITE','COHR'],w:68},
    {id:'transceivers',name:'Transceivers',theme:'Pluggable optical modules',stocks:['AAOI'],w:72},
    {id:'dsps',name:'Optical DSPs',theme:'DSP and networking silicon for optics',stocks:['MRVL','AVGO'],w:76},
    {id:'sipho',name:'Silicon photonics',theme:'Photonic integrated circuits',stocks:['POET'],w:80},
    {id:'mfg',name:'Manufacturing',theme:'Optical module assembly',stocks:['FN'],w:84},
    {id:'fiber',name:'Fiber',theme:'Optical fiber and specialty glass',stocks:['GLW'],w:88},
    {id:'network',name:'Networking',theme:'Optical transport systems',stocks:['CIEN'],w:92},
    {id:'substrates',name:'Substrates',theme:'Compound semiconductor substrates',stocks:['AXTI'],w:96},
    {id:'test',name:'Photonics chip testing',theme:'Wafer-level photonic and burn-in test',stocks:['AEHR'],w:100},
  ]},

  CYBER:{type:'pyramid',label_full:'CYBERSECURITY ECOSYSTEM',layers:[
    {id:'network',name:'Network',theme:'Firewall and secure access',stocks:['FTNT','CHKP','ZS'],w:68},
    {id:'endpoint',name:'Endpoint',theme:'EDR and endpoint platforms',stocks:['CRWD','S'],w:72},
    {id:'identity',name:'Identity',theme:'Workforce and customer identity',stocks:['OKTA','MSFT'],w:76},
    {id:'cloud',name:'Cloud',theme:'Cloud edge and platform security',stocks:['NET','PANW'],w:80},
    {id:'vuln',name:'Vulnerability',theme:'Exposure and vulnerability management',stocks:['TENB','QLYS'],w:84},
    {id:'recovery',name:'Recovery',theme:'Backup and ransomware recovery',stocks:['RBRK','CVLT'],w:88},
    {id:'agent',name:'AI Agent Security',theme:'Security for AI agents and copilots',stocks:['PANW','MSFT','S'],w:94},
    {id:'qsafe',name:'Quantum-safe',theme:'IBM post-quantum cryptography · NET quantum-safe networks · NXPI embedded hardware · BTQ quantum-resistant blockchain · LAES post-quantum chips · ARQQ quantum-safe encryption · QNC quantum RNGs',stocks:['IBM','NET','NXPI','BTQ','LAES','ARQQ','QNC'],w:100},
  ]},

  INDIA:{type:'pyramid',label_full:'INDIA CYBERSECURITY VALUE CHAIN',layers:[
    {id:'identity',name:'Identity and trust',theme:'PKI · eSign · access',stocks:['EMUDHRA'],w:64},
    {id:'endpoint',name:'Endpoint and email',theme:'Endpoint protection and security products',stocks:['QUICKHEAL','KRATIKAL'],w:68},
    {id:'network',name:'Network, OT and telecom',theme:'Telecom equipment · messaging · network software',stocks:['VALIANT','SUBEXLTD','ROUTE'],w:72},
    {id:'siem',name:'SIEM and threat intel',theme:'Security operations products made in India',stocks:['SATTRIX','TECHD'],w:76},
    {id:'oems',name:'Global OEMs',theme:'Not listed in India. No listed Indian web-app firewall, cloud-native security platform, or backup name yet',stocks:['PANW','FTNT','CRWD','CHKP'],w:80},
    {id:'distrib',name:'Distribution',theme:'They import global brands',stocks:['IVALUE','REDINGTON'],w:84},
    {id:'si',name:'System integration',theme:'Install and integrate at the client site',stocks:['ORIENTTECH','ADSL','DSSL','METAINFO'],w:88},
    {id:'audit',name:'Audit, VAPT and compliance',theme:'Test and assess security',stocks:['TACI','TECHD','KRATIKAL'],w:92},
    {id:'soc',name:'SOC and cloud security',theme:'Run security 24x7 as a service',stocks:['TATACOMM','TECHD','SATTRIX','ADSL'],w:96},
    {id:'it',name:'Large IT services',theme:'Banks · government · telecom · power and OT · enterprises',stocks:['TCS','INFY','HCLTECH','WIPRO'],w:100},
  ]},

  ROBOTICS:{type:'pyramid',label_full:'ROBOTICS · LIN JUN 2026',layers:[
    {id:'autonomy',name:'Autonomy & logistics',theme:'Warehouse AMRs · delivery bots · AV stacks · humanoids',stocks:['SYM','PATH','SERV','RRR','AUR','TSLA','XPEV'],w:68},
    {id:'industrial',name:'Industrial automation',theme:'Factory robots · motion control · machine vision · test',stocks:['ROK','ABB','HON','ZBRA','TER','CGNX','OUST'],w:74},
    {id:'medical',name:'Medical & surgical robotics',theme:'Surgical systems · med devices · robotic surgery',stocks:['ISRG','SYK','MDT','PRCT'],w:80},
    {id:'defense',name:'Defense & marine robotics',theme:'Drones · subsea · aerospace platforms',stocks:['LMT','GD','NOC','BA','KTOS','OII'],w:86},
    {id:'components',name:'Compute, power & components',theme:'AI edge · batteries · sensors · precision motion',stocks:['NVDA','AMZN','INDI','AMBA','INVZ','VPG','AMBQ','AMPX','KULR','LECO','SLDP','QS','FLNC','KRKNF'],w:100,up:true},
  ]},

  SEMICONDUCTOR:{type:'pyramid',label_full:'CRITICAL AI BOTTLENECK · SEMICONDUCTORS',layers:[
    {id:'compute',name:'Compute & CPU IP',theme:'GPUs · AI accelerators · x86 turnaround · ARM licensing',stocks:['AMD','INTC','ARM'],w:68},
    {id:'connectivity',name:'Data infrastructure & mixed-signal',theme:'Cloud networking · RF · analog & optical links',stocks:['MRVL','MXL','MTSI'],w:74},
    {id:'power_edge',name:'Power, sensing & edge logic',theme:'PMIC density · GaN/SiC · industrial & edge FPGAs',stocks:['MPWR','ON','NVTS','LSCC'],w:80},
    {id:'test_pack',name:'Test & assembly',theme:'HBM & accelerator test · OSAT · wire bond & packaging tools',stocks:['TER','FORM','AMKR','KLIC'],w:86},
    {id:'fab_sys',name:'Fab metrology & subsystems',theme:'Process control · capital equipment · ion implant · fluid delivery',stocks:['ONTO','VECO','ACLS','ICHR'],w:92},
    {id:'specialty',name:'Foundry & discrete / analog',theme:'Specialty capacity · discrete & broad analog',stocks:['GFS','DIOD'],w:100,up:true},
  ]},

  NUCLEAR:{type:'pyramid',label_full:'NUCLEAR ENERGY SUPPLY CHAIN',layers:[
    {id:'utilities',name:'Power Utilities & Operators',theme:'Grid reliability demand · baseload pricing power · power purchase visibility',stocks:['CEG','VST'],w:70},
    {id:'infrastructure',name:'Grid & Power Infrastructure',theme:'Nuclear-adjacent electrification spend · substation and conversion bottlenecks',stocks:['ETN','VRT','MPWR'],w:82},
    {id:'fuelcycle',name:'Fuel Cycle & Uranium',theme:'Long-term contracting cycle · enrichment risk · strategic stockpiles',stocks:['CCJ','URA'],w:92},
    {id:'upstream',name:'Critical Inputs',theme:'Copper and critical minerals for transmission, thermal systems, and hardening',stocks:['COPX','CPER','MP2'],w:100,up:true},
  ]},

  COMMODITY:{type:'flat',label_full:'COMMODITIES & MATERIALS',categories:[
    {id:'energy',name:'ENERGY',desc:'Nuclear + oil exposure · Power demand cycles · Fuel scarcity regimes',stocks:['CCJ','URA','USO']},
    {id:'precious',name:'PRECIOUS METALS',desc:'Gold + silver + platinum as inflation and macro risk hedges',stocks:['GLD','SLV','PPLT']},
    {id:'industrial',name:'INDUSTRIAL METALS',desc:'Copper electrification thesis · Mining beta · rare-earth optionality',stocks:['COPX','CPER','MP2']},
    {id:'battery',name:'BATTERY MATERIALS',desc:'Lithium cycle volatility · EV adoption path · supply concentration',stocks:['ALB','LTHM','LAC']},
    {id:'agri',name:'AGRICULTURE',desc:'Soft commodities and crop exposure for food inflation diversification',stocks:['DBA']},
    {id:'broad',name:'BROAD BASKET',desc:'Diversified commodity index exposure across energy and metals',stocks:['DBC']},
  ]},
};

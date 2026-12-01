class MgrDraw2D { // Manager intended for drawing of Electronic detector (2D) events

  constructor() {

    this._canvasesMain = [null, null];  // Array of two svg main canvases for XZ & YZ views of ED events
                                        // Each main canvas contains titles and embedded canvas
    this._canvasesEmb  = [null, null];  // Array of two svg embedded canvases

    // Fixed aspect ratio of the displayed OPERA world
    this._aspectRatio = (DetCfg.globDetBounds().xyzMax[2] -
                         DetCfg.globDetBounds().xyzMin[2])/
                        (DetCfg.globDetBounds().xyzMax[0] - 
                         DetCfg.globDetBounds().xyzMin[0]);

    // Height and width are the same for the both 2D canvases!
    this._canvMainHeight = 320; // Fixed!

    this._canvMainWidth = this._canvMainHeight*this._aspectRatio;
  
    this._canvEmbOffsets = {

      leftW:   60, //px
      rightW:  10, //px
      topW:    10, //px
      bottomW: 45  //px

    };

    this._canvEmbHeight = this._canvMainHeight - 
                          this._canvEmbOffsets.topW -
                          this._canvEmbOffsets.bottomW;

    this._canvEmbWidth  = this._canvMainWidth - 
                          this._canvEmbOffsets.leftW -
                          this._canvEmbOffsets.rightW;

    this._zoom = 1;  // Initial zoom for the canvases (the whole detector view)

    this._moveFactor = [0.2, 0.2, 0.2];

    this._zoomIsChanged = 1;

    this._viewIsChanged = 1;

    this._eventViewMode = 0;  // 0 - default (whole detector) view; 1 - event region view;

    // Coefficient for convertation of pixels to cm
    this._coefPixToCM = 0;

    // init value for zoom=1
    this._initCoefPixToCM = (DetCfg.globDetBounds().xyzMax[2] -
                             DetCfg.globDetBounds().xyzMin[2])/this._canvMainWidth;

    this._currViewBounds = {}; // Current view bounds of the canvases for the selected zoom

    // init value for zoom=1
    this._initViewBounds = {

      xyzMin: [

        DetCfg.globDetBounds().xyzMin[0],
        DetCfg.globDetBounds().xyzMin[1],
        DetCfg.globDetBounds().xyzMin[2]

      ],

      xyzMax: [

        DetCfg.globDetBounds().xyzMax[0],
        DetCfg.globDetBounds().xyzMax[1],
        DetCfg.globDetBounds().xyzMax[2]

      ]

    };

    // Bounds of a current event
    this._currEventBounds = {};

    // Start values to search for bounds of a current event
    this._initEventBounds = {

      xyzMin1: [

        DetCfg.globDetBounds().xyzMax[0],
        DetCfg.globDetBounds().xyzMax[1],
        DetCfg.globDetBounds().xyzMax[2]

      ],

      xyzMax1: [

        DetCfg.globDetBounds().xyzMin[0],
        DetCfg.globDetBounds().xyzMin[1],
        DetCfg.globDetBounds().xyzMin[2]

      ],

      xyzMin2: [ // Min2 and Max2 are needed to exclude from event area far distant single hits

        DetCfg.globDetBounds().xyzMax[0],
        DetCfg.globDetBounds().xyzMax[1],
        DetCfg.globDetBounds().xyzMax[2]

      ],

      xyzMax2: [

        DetCfg.globDetBounds().xyzMin[0],
        DetCfg.globDetBounds().xyzMin[1],
        DetCfg.globDetBounds().xyzMin[2]

      ]

    };

    this._scalesOfCanvEmb = [];   // Scales for X, Y, and Z of the embedded canvases

    // init value for zoom=1
    this._initScalesOfCanvEmb = [

      d3.scaleLinear()
        .domain([this._initViewBounds.xyzMin[0] +
                 this._initCoefPixToCM*this._canvEmbOffsets.bottomW,
                 this._initViewBounds.xyzMax[0] -
                 this._initCoefPixToCM*this._canvEmbOffsets.topW])
        .range([this._canvEmbHeight, 0]),

      d3.scaleLinear()
        .domain([this._initViewBounds.xyzMin[1] +
                 this._initCoefPixToCM*this._canvEmbOffsets.bottomW,
                 this._initViewBounds.xyzMax[1] -
                 this._initCoefPixToCM*this._canvEmbOffsets.topW])
        .range([this._canvEmbHeight, 0]),

      d3.scaleLinear()
        .domain([this._initViewBounds.xyzMin[2] +
                 this._initCoefPixToCM*this._canvEmbOffsets.leftW,
                 this._initViewBounds.xyzMax[2] - 
                 this._initCoefPixToCM*this._canvEmbOffsets.rightW])
        .range([0, this._canvEmbWidth])

    ];

    this._groupTTWallsIDs = [

      "groupTTWallsXZ",
      "groupTTWallsYZ"

    ];

    this._groupBrickWallsIDs = [

      "groupBrickWallsXZ",
      "groupBrickWallsYZ"

    ];

    this._groupRPCLayersIDs = [

      "groupRPCLayersXZ",
      "groupRPCLayersYZ"

    ];

    this._groupDTLayersIDs = [

      "groupDTLayersXZ",
      "groupDTLayersYZ"

    ];

    this._groupTTHitsIDs = [

      "groupTTHitsXZ",
      "groupTTHitsYZ"

    ];

    this._groupRPCHitsIDs = [

      "groupRPCHitsXZ",
      "groupRPCHitsYZ"

    ];

    this._groupDTHitsIDs = [

      "groupDTHitsXZ",
      ""      // There are no DT hits in YZ view

    ];

    //Sizes of hits for small zoom (far distance view mode)
    this._hitTTsizeFarView   = 6; // px
    this._hitRPCsizeFarView  = 6; // px
    this._hitDTradiusFarView = 3; // px

    // X, Y, and Z sizes of hits in px!
    this._hitTTdims  = [];
    this._hitRPCdims = [];

  };

  canvasesMain(ip) {

    if (ip === undefined) return this._canvasesMain;

    return this._canvasesMain[ip];

  };

  canvasesEmb(ip) {

    if (ip === undefined) return this._canvasesEmb;

    return this._canvasesEmb[ip];

  };

  aspectRatio() { return this._aspectRatio; };

  canvMainWidth()  { return this._canvMainWidth; };
  canvMainHeight() { return this._canvMainHeight; };

  canvEmbWidth()  { return this._canvEmbWidth; };
  canvEmbHeight() { return this._canvEmbHeight; };

  zoom(zz) {

    if (zz === undefined) return this._zoom;

    this._zoom = zz;

  }; 

  moveFactor(ip) {

    if (ip === undefined) return this._moveFactor;

    return this._moveFactor[ip];

  };

  zoomIsChanged(zc) {

    if (zc === undefined) return this._zoomIsChanged;

    this._zoomIsChanged = zc;

  };

  viewIsChanged(vc) {

    if (vc === undefined) return this._viewIsChanged;

    this._viewIsChanged = vc;

  };

  eventViewMode(vm) {

    if (vm === undefined) return this._eventViewMode;

    this._eventViewMode = vm;

  };

  canvEmbOffsets() { return this._canvEmbOffsets; };

  coefPixToCM(coef) {

    if (coef === undefined) return this._coefPixToCM;

    this._coefPixToCM = coef;
  };

  initCoefPixToCM() { return this._initCoefPixToCM; };

  scalesOfCanvEmb(scales) {

    if (scales === undefined) return this._scalesOfCanvEmb;

    this._scalesOfCanvEmb = scales;

  };

  initScalesOfCanvEmb() { return this._initScalesOfCanvEmb; };

  currViewBounds(currbounds) {

    if (currbounds === undefined) return this._currViewBounds;

    this._currViewBounds = currbounds;
  };

  initViewBounds() { return this._initViewBounds; };

  currEventBounds(currbounds) {

    if (currbounds === undefined) return this._currEventBounds;

    this._currEventBounds = currbounds;
  };

  initEventBounds() { return this._initEventBounds; };

  groupTTWallsIDs(ip) {

    if (ip === undefined) return this._groupTTWallsIDs;

    return this._groupTTWallsIDs[ip];

  };

  groupBrickWallsIDs(ip) {

    if (ip === undefined) return this._groupBrickWallsIDs;

    return this._groupBrickWallsIDs[ip];

  };

  groupRPCLayersIDs(ip) {

    if (ip === undefined) return this._groupRPCLayersIDs;

    return this._groupRPCLayersIDs[ip];

  };

  groupDTLayersIDs(ip) {

    if (ip === undefined) return this._groupDTLayersIDs;

    return this._groupDTLayersIDs[ip];

  };

  groupTTHitsIDs(ip) {

    if (ip === undefined) return this._groupTTHitsIDs;

    return this._groupTTHitsIDs[ip];

  };

  groupRPCHitsIDs(ip) {

    if (ip === undefined) return this._groupRPCHitsIDs;

    return this._groupRPCHitsIDs[ip];

  };

  groupDTHitsIDs(ip) {

    if (ip === undefined) return this._groupDTHitsIDs;

    return this._groupDTHitsIDs[ip];

  };

  hitTTsizeFarView()   { return this._hitTTsizeFarView; };
  hitRPCsizeFarView()  { return this._hitRPCsizeFarView; };
  hitDTradiusFarView() { return this._hitDTradiusFarView; };

  hitTTdims(ip) {

    if (ip === undefined) return this._hitTTdims;

    return this._hitTTdims[ip];

  };

  hitRPCdims(ip) {

    if (ip === undefined) return this._hitRPCdims;

    return this._hitRPCdims[ip];

  };

};

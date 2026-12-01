class MgrGeom2D { // Contains parameters of the OPERA electronic detectors geometry

  constructor() {

    this._wallsTT    = [];
    this._wallsBrick = [];
    this._layersRPC  = [];
    this._layersDT   = [];

  };

  wallsTT(ttwalls) {

    if (ttwalls === undefined) return this._wallsTT;

    this._wallsTT = ttwalls;

  };

  wallsBrick(brickwalls) {

    if (brickwalls === undefined) return this._wallsBrick;

    this._wallsBrick = brickwalls;

  };

  layersRPC(rpclayers) {

    if (rpclayers === undefined) return this._layersRPC;

    this._layersRPC = rpclayers;

  };

  layersDT(dtlayers) {

    if (dtlayers === undefined) return this._layersDT;

    this._layersDT = dtlayers;

  };

};

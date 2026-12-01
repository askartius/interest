class DetGeomElement { // Base class for geometry description of the OPERA detector components

  constructor(id, xMax, yMax, zMin, dimX, dimY, dimZ) {

    this._id = id;

    this._xyMax = [xMax, yMax]; // Array of xMax and yMax coordinates (in cm)

    this._zMin  = zMin;          // zMin coordinate (in cm)

    this._dims  = [dimX, dimY, dimZ];

    this._color       = "white"; //!!!
    this._borderColor = "white"; //!!!

  };

  id() { return this._id; };

  xyMax(ip) {

    if (ip === undefined) return this._xyMax;

    return this._xyMax[ip];

  };

  zMin() { return this._zMin; };

  dims(ip) {

    if (ip === undefined) return this._dims;

    return this._dims[ip];

  };

  color() { return this._color; };

  borderColor() { return this._borderColor; };

};
//-----------------------------------------------------------------------------

class WallTT extends DetGeomElement {

  constructor(id, xMax, yMax, zMin, dimX, dimY, dimZ) {

    super(id, xMax, yMax, zMin, dimX, dimY, dimZ);

    this._color = "darkgray";

    this._borderColor = "darkgray";

  };

};
//-----------------------------------------------------------------------------

class WallBrick extends DetGeomElement {

  constructor(id, xMax, yMax, zMin, dimX, dimY, dimZ) {

    super(id, xMax, yMax, zMin, dimX, dimY, dimZ);

    this._color = "mediumaquamarine";

    this._borderColor = "mediumaquamarine";

  };

};
//-----------------------------------------------------------------------------

class LayerRPC extends DetGeomElement {

  constructor(id, xMax, yMax, zMin, dimX, dimY, dimZ) {

    super(id, xMax, yMax, zMin, dimX, dimY, dimZ);

    this._color = "chocolate";

    this._borderColor = "chocolate";

  };

};
//-----------------------------------------------------------------------------

class LayerDT extends DetGeomElement {

  constructor(id, xMax, yMax, zMin, dimX, dimY, dimZ) {

    super(id, xMax, yMax, zMin, dimX, dimY, dimZ);

    this._color = "darkseagreen";

    this._borderColor = "darkseagreen";

  };

};
//-----------------------------------------------------------------------------

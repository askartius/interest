// Definitions of classes Hit, HitTT, HitRPC, and HitDT for hits of electronic detectors (ED)

class Hit { // base class for ED hits

  constructor(id, x, z) {

    this._id = id;

    this._x = x;   // X or Y coordinate (depending on XZ or YZ view) in the reference system of the OPERA detector 
    this._z = z;   // Z coordinate in the reference system of the OPERA detector 

    this._initColor = "black";

    this._color = this._initColor;

  };

  x() { return this._x; };
  z() { return this._z; };

  id() { return this._id; };

  color(col) {

    if (col === undefined) return this._color;

    this._color = col;

  };

};
//--------------------------------------------------------------------------

class HitTT extends Hit { // Hit of the Target Tracker (TT) detector

  constructor(id, x, z, ampl) {

    super(id, x, z);

    this._ampl = ampl; // amplitude of the TT signal (in photo-electrons, p.e.)

  };

  ampl() { return this._ampl; };

};
//--------------------------------------------------------------------------

class HitRPC extends Hit { // Hit of the RPC detector

  constructor(id, x, z, clLength) {

    super(id, x, z);

    this._clLength = clLength; // cluster length

  }

  clLength() { return this._clLength; }

};
//--------------------------------------------------------------------------

class HitDT extends Hit { // Hit of the HPT (drift tubes) detector

  constructor(id, x, z, driftDist) {

    super(id, x, z);

    this._driftDist = driftDist; // drift distance

  }

  driftDist() { return this._driftDist; }

};
//--------------------------------------------------------------------------

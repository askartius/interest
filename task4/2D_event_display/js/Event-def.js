class Event { // OPERA event object will contain experimental data to be displayed in the main window

  constructor() {

    this._id = 0;             // OPERA event id (11-digit integer number)

    this._date = {};          // Date object made of the OPERA event header time (millisecons since 01.01.1970)

    this._hitsTT  = [[], []]; // Array of 2 arrays (for XZ & YZ views) of the Target Tracker (TT) hits
    this._hitsRPC = [[], []]; // Array of 2 arrays (for XZ & YZ views) of the RPC hits
    this._hitsDT  = [[], []]; // Array of 2 arrays (the array for YZ view is empty!) of the drift tube (DT) hits

  };

  id(jd) {

    if (jd === undefined) return this._id;

    this._id = jd;
  };

  date(ts) {

    if (ts === undefined) return this._date;

    this._date = new Date(ts);

  };

  hitsTT(tthits) {

    if (tthits === undefined) return this._hitsTT;

    this._hitsTT = tthits;

  };

  hitsRPC(rpchits) {

    if (rpchits === undefined) return this._hitsRPC;

    this._hitsRPC = rpchits;

  };

  hitsDT(dthits) {

    if (dthits === undefined) return this._hitsDT;

    this._hitsDT = dthits;

  };

};

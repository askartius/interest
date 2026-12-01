"use strict";
//-----------

const display2d = new Display2d();

display2d.mgrGeom2D( new MgrGeom2D() );

const gm2D = display2d.mgrGeom2D();

display2d.mgrDraw2D( new MgrDraw2D() );

const dm2D = display2d.mgrDraw2D();

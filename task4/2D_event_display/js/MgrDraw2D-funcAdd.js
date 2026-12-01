//dm2D  == display2d.mgrDraw2D()  !!!
//gm2D  == display2d.mgrGeom2D()  !!!
//-----------------------------------

dm2D.initGraphics = function() {

  dm2D.canvasesMain()[0] = d3.select("#div-canvas-2D-XZ")
                             .append("svg")
                               .attr("class",  "canvas-bordered-black")
                               .attr("id",     "canvasMain-2D-XZ")
                               .attr("width",  dm2D.canvMainWidth())
                               .attr("height", dm2D.canvMainHeight());

  dm2D.canvasesMain()[1] = d3.select("#div-canvas-2D-YZ")
                             .append("svg")
                               .attr("class",  "canvas-bordered-black")
                               .attr("id",     "canvasMain-2D-YZ")
                               .attr("width",  dm2D.canvMainWidth())
                               .attr("height", dm2D.canvMainHeight());

  d3.select("#canvasMain-2D-XZ")
    .append("g")
    .attr("id",        "groupCanvasEbm-2D-XZ")
    .attr("transform", "translate(" + dm2D.canvEmbOffsets().leftW + ", " +
                                      dm2D.canvEmbOffsets().topW + ")");

  d3.select("#canvasMain-2D-YZ")
    .append("g")
    .attr("id",        "groupCanvasEbm-2D-YZ")
    .attr("transform", "translate(" + dm2D.canvEmbOffsets().leftW + ", " +
                                      dm2D.canvEmbOffsets().topW + ")");

  dm2D.canvasesEmb()[0] = d3.select("#groupCanvasEbm-2D-XZ")
                            .append("svg")
                              .attr("class",  "canvas2D")
                              .attr("id",     "canvasEbm-2D-XZ")
                              .attr("width",  dm2D.canvEmbWidth())
                              .attr("height", dm2D.canvEmbHeight());

  dm2D.canvasesEmb()[1] = d3.select("#groupCanvasEbm-2D-YZ")
                            .append("svg")
                              .attr("class",  "canvas2D")
                              .attr("id",     "canvasEbm-2D-YZ")
                              .attr("width",  dm2D.canvEmbWidth())
                              .attr("height", dm2D.canvEmbHeight());

  dm2D.createDrawGroupsAndTitles();

  dm2D.setInitViewParams();

};
//------------------------------------------------------------------------------

dm2D.createDrawGroupsAndTitles = function() {

  for (let ip = 0; ip < 2; ip++) {

    dm2D.canvasesEmb(ip).append("g")
                        .attr("id", dm2D.groupTTWallsIDs(ip));

    dm2D.canvasesEmb(ip).append("g")
                        .attr("id", dm2D.groupBrickWallsIDs(ip));

    dm2D.canvasesEmb(ip).append("g")
                        .attr("id", dm2D.groupRPCLayersIDs(ip));

    dm2D.canvasesEmb(ip).append("g")
                        .attr("id", dm2D.groupDTLayersIDs(ip));

    dm2D.canvasesEmb(ip).append("g")
                        .attr("id", dm2D.groupTTHitsIDs(ip));

    dm2D.canvasesEmb(ip).append("g")
                        .attr("id", dm2D.groupRPCHitsIDs(ip));

    if (!ip) dm2D.canvasesEmb(0).append("g")
                                .attr("id", dm2D.groupDTHitsIDs(0));

  }

};
//-----------------------------------------------------------------------------

dm2D.setInitViewParams = function() {

  dm2D.coefPixToCM(dm2D.initCoefPixToCM());

  $.extend(true, dm2D.currViewBounds(), dm2D.initViewBounds());

  $.extend(true, dm2D.scalesOfCanvEmb(), dm2D.initScalesOfCanvEmb());

  dm2D.setFarViewHitSizes();

};
//-----------------------------------------------------------------------------

dm2D.onEventChange = function() {

  if (dm2D.zoom() !== 1) {

    dm2D.zoom(1);

    dm2D.zoomIsChanged(1);
    dm2D.viewIsChanged(1);

  }

  dm2D.displayEventInfo();

  switch ( dm2D.eventViewMode() ) {

  case 1: // event region view mode
    dm2D.zoomToEvent();
    break;

  default: // full detector view mode

    dm2D.updateCanvases();
  }

};
//-----------------------------------------------------------------------------

dm2D.displayEventInfo = function() {

  const evId = display2d.event().id();

  const inputEvent2D = document.getElementById("input-event-2D");

  inputEvent2D.value = evId;

  const dateFormatOptions = {

    timeZone: "UTC",
    hour12:    false,

    year:     "numeric",
    month:    "short",
    day:      "2-digit",
    hour:     "2-digit",
    minute:   "2-digit"

  }

  const titleBeg = "Event: " + evId + ", " +
                           display2d.event().date().toLocaleString("en-US", dateFormatOptions) +
                           " (UTC),";

  $("#span-canvas-2D-XZ-title").text(titleBeg + " 2D: TOP VIEW");
  $("#span-canvas-2D-YZ-title").text(titleBeg + " 2D: SIDE VIEW");

};
//-----------------------------------------------------------------------------

dm2D.zoomToDetector = function() {

  dm2D.eventViewMode(0);

  display2d.loadPrevOrNextEvent(0);

  $('#btn-ed-zoom-event').removeClass('active');
  $('#btn-ed-zoom-det').addClass('active');

};
//-----------------------------------------------------------------------------

dm2D.zoomToEvent = function() {

  dm2D.eventViewMode(1);

  if ( !dm2D.findEventBounds() ) return; //!!!

  const DDxyz = [];

  for (let ip = 0; ip < 3; ip++)
    DDxyz[ip] = dm2D.currEventBounds().xyzMax1[ip] - dm2D.currEventBounds().xyzMin1[ip];

  const dDDxy = DDxyz[1] - DDxyz[0];

  if (dDDxy >= 0) {

    dm2D.currEventBounds().xyzMin1[0] -= dDDxy/2;
    dm2D.currEventBounds().xyzMax1[0] += dDDxy/2;

    DDxyz[0] += dDDxy;

  }
  else {

    dm2D.currEventBounds().xyzMin1[1] += dDDxy/2;
    dm2D.currEventBounds().xyzMax1[1] -= dDDxy/2;

    DDxyz[1] -= dDDxy;

  }

  const xyzmin = [];
  const xyzmax = [];

  const aspectRatioEvent = DDxyz[2]/DDxyz[0];

  if (aspectRatioEvent >= dm2D.aspectRatio()) {

    xyzmin[2] = dm2D.currEventBounds().xyzMin1[2];
    xyzmax[2] = dm2D.currEventBounds().xyzMax1[2];

    const DDxyNew = DDxyz[2]/dm2D.aspectRatio();

    for (let ip = 0; ip < 2; ip++) {

      const dxy = (DDxyNew - DDxyz[0])/2;

      xyzmin[ip] = dm2D.currEventBounds().xyzMin1[ip] - dxy;
      xyzmax[ip] = dm2D.currEventBounds().xyzMax1[ip] + dxy;

    }

  }
  else {

    for (let ip = 0; ip < 2; ip++) {

      xyzmin[ip] = dm2D.currEventBounds().xyzMin1[ip];
      xyzmax[ip] = dm2D.currEventBounds().xyzMax1[ip];

    }

    const DDzNew = DDxyz[0]*dm2D.aspectRatio();

    const dz = (DDzNew - DDxyz[2])/2;

    xyzmin[2] = dm2D.currEventBounds().xyzMin1[2] - dz;
    xyzmax[2] = dm2D.currEventBounds().xyzMax1[2] + dz;

  }

  let nbOfBadBounds = 0;

  for (let ip = 0; ip < 3; ip++) {

    nbOfBadBounds = 0;

    let xyzShift = xyzmin[ip] - DetCfg.globDetBounds().xyzMin[ip];

    if (xyzShift < -0.1) {

      nbOfBadBounds++;

      xyzmin[ip] -= xyzShift;
      xyzmax[ip] -= xyzShift;

    }

    xyzShift = DetCfg.globDetBounds().xyzMax[ip] - xyzmax[ip];

    if (xyzShift < -0.1) {

      nbOfBadBounds++;

      if (nbOfBadBounds > 1) break; //!!!

      xyzmin[ip] += xyzShift;
      xyzmax[ip] += xyzShift;

    }

    if (nbOfBadBounds) {

      xyzShift = xyzmin[ip] - DetCfg.globDetBounds().xyzMin[ip];

      if (xyzShift < -0.1) {

        nbOfBadBounds++;

        break; //!!!
      }

    }

  }

  if (nbOfBadBounds > 1) {

    for (let ip = 0; ip < 3; ip++) {

      xyzmin[ip] = DetCfg.globDetBounds().xyzMin[ip];
      xyzmax[ip] = DetCfg.globDetBounds().xyzMax[ip];

    }

  }

  dm2D.setNewCurrViewBounds(xyzmin, xyzmax);

  $('#btn-ed-zoom-event').addClass('active');
  $('#btn-ed-zoom-det').removeClass('active');

};
//-----------------------------------------------------------------------------

dm2D.setNewCurrViewBounds = function(xyzmin, xyzmax) {

  dm2D.currViewBounds({

    xyzMin: [xyzmin[0], xyzmin[1], xyzmin[2] ],
    xyzMax: [xyzmax[0], xyzmax[1], xyzmax[2] ],

  });

  const zoomTest = (DetCfg.globDetBounds().xyzMax[2] -
                    DetCfg.globDetBounds().xyzMin[2])/(xyzmax[2] - xyzmin[2]);

  dm2D.zoom(zoomTest);

  dm2D.zoomIsChanged(1);
  dm2D.viewIsChanged(1);

  dm2D.updateCanvases();

};
//-----------------------------------------------------------------------------

dm2D.findEventBounds = function() {

  $.extend(true, dm2D.currEventBounds(), dm2D.initEventBounds());

  for (let ip = 0; ip < 2; ip++) {

    dm2D.findMinMaxBoundsForHits(ip, display2d.event().hitsTT()[ip]);

    dm2D.findMinMaxBoundsForHits(ip, display2d.event().hitsRPC()[ip]);

  }

  dm2D.findMinMaxBoundsForHits(0, display2d.event().hitsDT()[0]);

  if ( (dm2D.currEventBounds().xyzMin1[0] == dm2D.initEventBounds().xyzMin1[0]) ||
       (dm2D.currEventBounds().xyzMin1[1] == dm2D.initEventBounds().xyzMin1[1]) ||
       (dm2D.currEventBounds().xyzMin1[2] == dm2D.initEventBounds().xyzMin1[2]) )
    return false; //!!!

  const totalNbOfHits = [0, 0];

  totalNbOfHits[0] += display2d.event().hitsDT()[0].length;

  for (let ip = 0; ip < 2; ip++) {

    totalNbOfHits[ip] += display2d.event().hitsTT()[ip].length;

    totalNbOfHits[ip] += display2d.event().hitsRPC()[ip].length;

    if (totalNbOfHits[ip] > 10) dm2D.checkMin12Max12BoundsForHits(ip, 200);

  }

  if (totalNbOfHits[0] + totalNbOfHits[1] > 10) dm2D.checkMin12Max12BoundsForHits(2, 400);

  for (let ip = 0; ip < 2; ip++) {

    dm2D.currEventBounds().xyzMin1[ip] -= 50; // cm
    dm2D.currEventBounds().xyzMax1[ip] += 50; // cm

  }

  dm2D.currEventBounds().xyzMin1[2] -= 200; // cm
  dm2D.currEventBounds().xyzMax1[2] += 200; // cm

  return true;

};
//-----------------------------------------------------------------------------

dm2D.findMinMaxBoundsForHits = function(ip, hits) {

  const nbOfHits = hits.length;

  for (let ih = 0; ih < nbOfHits; ih++) {

    const hitXY = hits[ih].x();

    if (dm2D.currEventBounds().xyzMin1[ip] >= hitXY )
      dm2D.currEventBounds().xyzMin1[ip] = hitXY;
    else {

      if (dm2D.currEventBounds().xyzMin2[ip] > hitXY )
        dm2D.currEventBounds().xyzMin2[ip] = hitXY;

    }

    if (dm2D.currEventBounds().xyzMax1[ip] <= hitXY )
      dm2D.currEventBounds().xyzMax1[ip] = hitXY;
    else {

      if (dm2D.currEventBounds().xyzMax2[ip] < hitXY )
        dm2D.currEventBounds().xyzMax2[ip] = hitXY;

    }

    const hitZ  = hits[ih].z();

    if (dm2D.currEventBounds().xyzMin1[2] >= hitZ )
      dm2D.currEventBounds().xyzMin1[2] = hitZ;
    else {

      if (dm2D.currEventBounds().xyzMin2[2] > hitZ )
        dm2D.currEventBounds().xyzMin2[2] = hitZ;

    }

    if (dm2D.currEventBounds().xyzMax1[2] <= hitZ )
      dm2D.currEventBounds().xyzMax1[2] = hitZ;
    else {

      if (dm2D.currEventBounds().xyzMax2[2] < hitZ )
        dm2D.currEventBounds().xyzMax2[2] = hitZ;

    }

  }

};
//-----------------------------------------------------------------------------

dm2D.checkMin12Max12BoundsForHits = function(ip, maxDist) {

  const xyzMin2 = dm2D.currEventBounds().xyzMin2[ip];

  if (xyzMin2 < dm2D.initEventBounds().xyzMin1[ip]) {

    if (xyzMin2 - dm2D.currEventBounds().xyzMin1[ip] > maxDist)
      dm2D.currEventBounds().xyzMin1[ip] = xyzMin2;

  }

  const xyzMax2 = dm2D.currEventBounds().xyzMax2[ip];

  if (xyzMax2 > dm2D.initEventBounds().xyzMax1[ip]) {

    if (dm2D.currEventBounds().xyzMax1[ip] - xyzMax2 > maxDist)
      dm2D.currEventBounds().xyzMax1[ip] = xyzMax2;

  }

};
//-----------------------------------------------------------------------------

dm2D.moveView = function(ip, dirLRUD) {

  // ip = 0, 1, or 2 for moving along X, Y, and Z

  // dirLRUD - direction of moving (left, right, up, or down)
  // dirLRUD =  1 for moving to right or up
  // dirLRUD = -1 for moving to left or down

  // E.g.: Move the XZ camera up (detector - down) if ip==0 and dirLRUD==1
  // E.g.: Move both XZ and YZ cameras left (detector - right) if ip==2 and dirLRUD==-1

  if (dm2D.zoom() < 1.25) return; //!!!

  dm2D.viewIsChanged(1);

  const xyzmin = [0, 0, 0];
  const xyzmax = [0, 0, 0];

  const DDxyz = dm2D.currViewBounds().xyzMax[ip] - dm2D.currViewBounds().xyzMin[ip];

  const dxyz = DDxyz*dm2D.moveFactor(ip);

  xyzmin[ip] = dm2D.currViewBounds().xyzMin[ip] + dirLRUD*dxyz;
  xyzmax[ip] = dm2D.currViewBounds().xyzMax[ip] + dirLRUD*dxyz;

  const xyzShift = (dirLRUD > 0) ? (DetCfg.globDetBounds().xyzMax[ip] - xyzmax[ip])
                                 : (xyzmin[ip] - DetCfg.globDetBounds().xyzMin[ip]);

  if (xyzShift < -0.1) {

    xyzmin[ip] += dirLRUD*xyzShift;
    xyzmax[ip] += dirLRUD*xyzShift;

  }

  dm2D.currViewBounds().xyzMin[ip] = xyzmin[ip];
  dm2D.currViewBounds().xyzMax[ip] = xyzmax[ip];

  dm2D.updateCanvases();

};
//-----------------------------------------------------------------------------

dm2D.updateCanvases = function() {

  if (dm2D.canvasesMain(0) === null) dm2D.initGraphics();

  if (dm2D.viewIsChanged()) {

    const zoom = dm2D.zoom();

    if (zoom == 1) dm2D.setInitViewParams();
    else {

      if (dm2D.zoomIsChanged()) {

        dm2D.updateCoefPixToCM();

        dm2D.setFarViewHitSizes();

        dm2D.zoomIsChanged(0);

      }

      dm2D.updateScalesOfCanvEmb();

    }

    dm2D.clearCanvases();

    for (let ip = 0; ip < 2; ip++) {

      dm2D.drawDet(ip);

      dm2D.drawEvent(ip);

    }

    dm2D.viewIsChanged(0);

    if (zoom === 1) {

      $('#btn-ed-zoom-in').removeClass('active');
      $('#btn-ed-zoom-out').removeClass('active');

    }
    else if (zoom > 1) {

      $('#btn-ed-zoom-in').addClass('active');
      $('#btn-ed-zoom-out').removeClass('active');

    }
    else {

      $('#btn-ed-zoom-in').removeClass('active');
      $('#btn-ed-zoom-out').addClass('active');

    }

    return; //!!!
  }

  for (let ip = 0; ip < 2; ip++) {

    dm2D.clearEvent(ip);

    dm2D.drawEvent(ip);

  }

};
//-----------------------------------------------------------------------------

dm2D.updateCoefPixToCM = function() {

  dm2D.coefPixToCM( (dm2D.currViewBounds().xyzMax[2] -
                        dm2D.currViewBounds().xyzMin[2])/dm2D.canvMainWidth() );

};
//-----------------------------------------------------------------------------

dm2D.updateScalesOfCanvEmb = function() {

  dm2D.scalesOfCanvEmb([

    d3.scaleLinear()
      .domain([dm2D.currViewBounds().xyzMin[0] +
               dm2D.coefPixToCM()*dm2D.canvEmbOffsets().bottomW,
               dm2D.currViewBounds().xyzMax[0] -
               dm2D.coefPixToCM()*dm2D.canvEmbOffsets().topW])
      .range([dm2D.canvEmbHeight(), 0]),

    d3.scaleLinear()
      .domain([dm2D.currViewBounds().xyzMin[1] +
               dm2D.coefPixToCM()*dm2D.canvEmbOffsets().bottomW,
               dm2D.currViewBounds().xyzMax[1] -
               dm2D.coefPixToCM()*dm2D.canvEmbOffsets().topW])
      .range([dm2D.canvEmbHeight(), 0]),

    d3.scaleLinear()
      .domain([dm2D.currViewBounds().xyzMin[2] +
               dm2D.coefPixToCM()*dm2D.canvEmbOffsets().leftW,
               dm2D.currViewBounds().xyzMax[2] - 
               dm2D.coefPixToCM()*dm2D.canvEmbOffsets().rightW])
      .range([0, dm2D.canvEmbWidth()])

  ]);

};
//-----------------------------------------------------------------------------

dm2D.clearCanvases = function() {

  for (let ip = 0; ip < 2; ip++) {

    dm2D.clearDet(ip);

    dm2D.clearEvent(ip);

  }

};
//-----------------------------------------------------------------------------

dm2D.drawDet = function(ip) {

  dm2D.drawDetElems(ip, dm2D.groupTTWallsIDs(ip),    gm2D.wallsTT());
  dm2D.drawDetElems(ip, dm2D.groupBrickWallsIDs(ip), gm2D.wallsBrick());
  dm2D.drawDetElems(ip, dm2D.groupRPCLayersIDs(ip),  gm2D.layersRPC());
  dm2D.drawDetElems(ip, dm2D.groupDTLayersIDs(ip),   gm2D.layersDT());

};
//-----------------------------------------------------------------------------

dm2D.clearDet = function(ip) {

  d3.select("#" + dm2D.groupTTWallsIDs(ip))
    .selectAll('rect')
    .remove();

  d3.select("#" + dm2D.groupBrickWallsIDs(ip))
    .selectAll('rect')
    .remove();

  d3.select("#" + dm2D.groupRPCLayersIDs(ip))
    .selectAll('rect')
    .remove();

  d3.select("#" + dm2D.groupDTLayersIDs(ip))
    .selectAll('rect')
    .remove();

};
//-----------------------------------------------------------------------------

dm2D.drawDetElems = function(ip, groupIDs, detElems) {

  const detElemBoxes = d3.select("#" + groupIDs)
                         .selectAll('rect')
                         .data(detElems);

  detElemBoxes
    .enter()
    .append('rect')
    .attr('x', function(d) {
      return dm2D.scalesOfCanvEmb()[2](d.zMin());
    })
    .attr('y', function(d) {
      return dm2D.scalesOfCanvEmb()[ip](d.xyMax(ip));
    })
    .attr('width', function(d) {
      return d.dims(2)/dm2D.coefPixToCM();
    })
    .attr('height', function(d) {
      return d.dims(ip)/dm2D.coefPixToCM();
    })
    .attr('fill', function(d) {
      return d.color();
    })
    .attr('stroke', function(d) {
      return d.borderColor();
    });

};
//-----------------------------------------------------------------------------

dm2D.drawEvent = function(ip) {

  dm2D.drawTTHits(ip);

  dm2D.drawRPCHits(ip);

  if (!ip) dm2D.drawDTHits();

};
//-----------------------------------------------------------------------------

dm2D.clearEvent = function(ip) {

  d3.select("#" + dm2D.groupTTHitsIDs(ip))
    .selectAll('rect')
    .remove();

  d3.select("#" + dm2D.groupRPCHitsIDs(ip))
    .selectAll('rect')
    .remove();

  if (!ip) d3.select("#" + dm2D.groupDTHitsIDs(0))
             .selectAll('circle')
             .remove();

};
//-----------------------------------------------------------------------------

dm2D.drawTTHits = function(ip) {

  const TTHitBoxes = d3.select("#" + dm2D.groupTTHitsIDs(ip))
                       .selectAll('rect')
                       .data(display2d.event().hitsTT()[ip]);

  const w2 = dm2D.hitTTdims(2)/2;
  const h2 = dm2D.hitTTdims(ip)/2;

  TTHitBoxes
	.enter()
	.append('rect')
	.attr('id', function(d) {

	  return "h" + d.id();

	})
	.attr('x', function(d) {

	  return dm2D.scalesOfCanvEmb()[2](d.z()) - w2;

	})
	.attr('y', function(d) {

	  return dm2D.scalesOfCanvEmb()[ip](d.x()) - h2;

	})
	.attr('width', function(d) {

	  return 0.005 * d.ampl() * DetCfg.brickDims(2) / dm2D.coefPixToCM() + dm2D.hitTTdims(2) ;

	})
	.attr('height', function(d) {

	  return dm2D.hitTTdims(ip);

	})
	.attr('fill', function(d) {

	  return d.color();

	});

};
//-----------------------------------------------------------------------------

dm2D.drawRPCHits = function(ip) {

  const RPCHitBoxes = d3.select("#" + dm2D.groupRPCHitsIDs(ip))
                        .selectAll('rect')
                        .data(display2d.event().hitsRPC()[ip]);

  const w2 = dm2D.hitRPCdims(2)/2;
  const h2 = dm2D.hitRPCdims(ip)/2;

  RPCHitBoxes
    .enter()
    .append('rect')
    .attr('id', function(d) {

      return "h" + d.id();

    })
    .attr('x', function(d) {

      return dm2D.scalesOfCanvEmb()[2](d.z()) - w2;

    })
    .attr('y', function(d) {

      return dm2D.scalesOfCanvEmb()[ip](d.x()) - h2;

    })
    .attr('width', function(d) {

      return dm2D.hitRPCdims(2);

    })
    .attr('height', function(d) {

      return dm2D.hitRPCdims(ip);

    })
    .attr('fill', function(d) {

      return d.color();

    });

};
//-----------------------------------------------------------------------------

dm2D.drawDTHits = function() {

  const DTHitCircles = d3.select("#" + dm2D.groupDTHitsIDs(0))
                         .selectAll('circle')
                         .data(display2d.event().hitsDT()[0]);

  DTHitCircles
    .enter()
    .append('circle')
    .attr('id', function(d) {

      return "h" + d.id();

    })
    .attr('cx', function(d) {

      return dm2D.scalesOfCanvEmb()[2](d.z());

    })
    .attr('cy', function(d) {

      return dm2D.scalesOfCanvEmb()[0](d.x());

    })
    .attr('r', function(d) {

      return dm2D.hitDTradiusFarView();

    })
    .attr('fill', function(d) {

      return d.color();

    });

};
//-----------------------------------------------------------------------------

dm2D.setFarViewHitSizes = function() {

  for (let ip = 0; ip < 3; ip++) {

    dm2D.hitTTdims()[ip]  = dm2D.hitTTsizeFarView();
    dm2D.hitRPCdims()[ip] = dm2D.hitRPCsizeFarView();

  }

};
//-----------------------------------------------------------------------------

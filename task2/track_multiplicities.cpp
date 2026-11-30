void track_multiplicities() {
	TH1I* hist = new TH1I("hist", "Track multiplicities;Track multiplicity;", 10, -0.5, 9.5);
	
	TSystemDirectory dir("dir", "./data");
	TList* files = dir.GetListOfFiles();
	TIter iter(files);
	TSystemFile* file;
	TString fileName;

	while((file = (TSystemFile*) iter())) {
		fileName = file->GetName();

		if(!file->IsDirectory() && fileName.Contains("Vertex.csv")) {
			ROOT::RDF::FromCSV("./data/" + fileName)
				.Define("vertex", "TVector3(posX, posY, posZ)")
				.Foreach([&hist, &fileName](TVector3 vertex) {
						Long64_t mult = 0;
						
						ROOT::RDF::FromCSV("./data/" + fileName.ReplaceAll("Vertex", "Tracks"))
							.Define("start", "TVector3(posX, posY, posZ)")
							.Foreach([&mult, vertex](TVector3 start) {
									if(vertex == start) {
										mult++;
									}
							}, {"start"});

						hist->Fill(mult);
				}, {"vertex"});
		}
	}

	delete files;

	TCanvas* canvas = new TCanvas("canvas", "Track multiplicities", 800, 800);
	hist->Draw();
}

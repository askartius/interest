void track_multiplicities() {
	TH1I* hist = new TH1I("hist", "Track multiplicities;Track multiplicity;Vertices", 18, 0.5, 18.5);
	hist->GetXaxis()->CenterTitle(1);
	hist->GetXaxis()->SetTitleOffset(1.2);
	hist->GetXaxis()->SetNdivisions(18);
	hist->GetYaxis()->CenterTitle(1);
	hist->SetMarkerStyle(kFullCircle);
	
	TSystemDirectory dir("dir", "./data");
	TList* files = dir.GetListOfFiles();
	TIter iter(files);
	TSystemFile* file;
	TString fileName;

	while((file = (TSystemFile*) iter())) {
		fileName = file->GetName();

		if(!file->IsDirectory() && fileName.Contains("Vertex.csv")) {
			ROOT::RDF::FromCSV("./data/" + fileName)
				.Foreach([&hist, &fileName]() {
						Long64_t mult = 0;
						
						ROOT::RDF::FromCSV("./data/" + fileName.ReplaceAll("Vertex", "Tracks")).Foreach([&mult]() { mult++; }, {});

						hist->Fill(mult);
				}, {});
		}
	}

	delete files;

	TCanvas* canvas = new TCanvas("canvas", "Track multiplicities", 800, 800);
	hist->Draw("E0");
	canvas->SaveAs("track_multiplicities.png");
}

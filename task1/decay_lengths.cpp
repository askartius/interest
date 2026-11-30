void decay_lengths() {
	TH1D* hist = new TH1D("hist", "Decay lengths of charmed hadrons;Decay length (#mum);Events", 9, 0., 5500.);
	hist->GetXaxis()->CenterTitle(true);
	hist->GetXaxis()->SetTitleOffset(1.2);
	hist->GetYaxis()->CenterTitle(true);
	hist->SetMarkerStyle(kFullCircle);
	
	TSystemDirectory dir("dir", "./data");
	TList* files = dir.GetListOfFiles();
	TIter iter(files);
	TSystemFile* file;
	TString fileName;

	while((file = (TSystemFile*) iter())) {
		fileName = file->GetName();

		if(!file->IsDirectory() && fileName.Contains("TrackLines.csv")) {
			ROOT::RDF::FromCSV("./data/" + fileName)
				.Filter("trType == 9")
				.Define("len", "sqrt((posX2 - posX1) * (posX2 - posX1) + (posY2 - posY1) * (posY2 - posY1) + (posZ2 - posZ1) * (posZ2 - posZ1))")
				.Foreach([&hist](double val) {
						hist->Fill(val);
				}, {"len"});
		}
	}

	delete files;

	TCanvas* canvas = new TCanvas("canvas", "Decay lengths", 800, 800);
	hist->Draw("E0");
	canvas->SaveAs("decay_lengths.png");
}

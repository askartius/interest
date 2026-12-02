void track_angles() {
	TH2D* hist = new TH2D("hist", "Track angles;XZ angle (rad);YZ angle (rad)", 25, -0.6, 0.6, 25, -0.6, 0.6);
	hist->GetXaxis()->CenterTitle(1);
	hist->GetXaxis()->SetTitleOffset(1.2);
	hist->GetYaxis()->CenterTitle(1);
	hist->GetYaxis()->SetTitleOffset(1.2);
	gStyle->SetStatX(0.2);
	gStyle->SetStatY(1);

	TSystemDirectory dir("dir", "./data/");
	TList* files = dir.GetListOfFiles();
	TIter iter(files);
	TSystemFile* file;
	TString fileName;

	while((file = (TSystemFile*) iter())) {
		fileName = file->GetName();

		if(!file->IsDirectory() && fileName.Contains("Tracks.csv")) {
			ROOT::RDF::FromCSV("./data/" + fileName)
				.Filter("trType == 1")
				.Foreach([&hist](double slopeXZ, double slopeYZ) {
						hist->Fill(TMath::ATan(slopeXZ), TMath::ATan(slopeYZ));
				}, {"slopeXZ", "slopeYZ"});
		}
	}

	delete files;

	TCanvas* canvas = new TCanvas("Canvas", "Track angles", 800, 800);
	hist->Draw("colz");
	canvas->SaveAs("track_angles.png");
}

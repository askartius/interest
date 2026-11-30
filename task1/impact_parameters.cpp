#include "TSystemDirectory.h"
#include "TSystemFile.h"
#include "TList.h"
#include "TH1D.h"

void impact_parameters() {
	TH1D* hist = new TH1D("hist", "Impact parameters of the daughter particle tracks;Impact parameter (#mum);Tracks", 10, 0., 500.);
	hist->GetXaxis()->CenterTitle(1);
	hist->GetXaxis()->SetTitleOffset(1.2);
	hist->GetYaxis()->CenterTitle(1);
	hist->SetMarkerStyle(kFullCircle);

	TSystemDirectory dir("dir", "./data");
	TList* files = dir.GetListOfFiles();
	TIter iter(files);
	TSystemFile* file;
	TString fileName;

	while((file = (TSystemFile*) iter())) {
		fileName = file->GetName();

		if(!file->IsDirectory() && fileName.Contains("TrackLines.csv")) {
			auto data = ROOT::RDF::FromCSV("./data/" + fileName)
				.Filter("trType == 2 || trType == 9 || trType == 10")
				.Define("start", "TVector3(posX1, posY1, posZ1)")
				.Define("end", "TVector3(posX2, posY2, posZ2)");
			auto types = data.Take<Long64_t>("trType");
			auto starts = data.Take<TVector3>("start");
			auto ends = data.Take<TVector3>("end");

			for(size_t i = 0; i < types->size(); ++i) {
				if((*types)[i] == 9) {
					TVector3 primaryVertex = (*starts)[i];
					TVector3 trackStart = (*ends)[i];

					for(size_t j = 0; j < types->size(); ++j) {
						if(/*(*types)[j] == 10 && */trackStart == (*starts)[j]) {
							TVector3 trackEnd = (*ends)[j];

							hist->Fill(
									(trackEnd - trackStart).Cross(primaryVertex - trackStart).Mag() / (trackEnd - trackStart).Mag()
							);
						}
					}
				}
			}
		}
	}

	delete files;

	TCanvas* canvas = new TCanvas("canvas", "Impact parameters", 800, 800);
	hist->Draw("E0");
	canvas->SaveAs("impact_parameters.png");
}

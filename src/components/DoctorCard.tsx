import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MapPin, Star, Clock, Phone } from "lucide-react";

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  location: string;
  clinicName: string;
  rating: number;
  patientStories: number;
  consultationFee: number;
  image: string;
  availability: "Available Today" | "Available" | "Busy";
  isAd?: boolean;
}

interface DoctorCardProps {
  doctor: Doctor;
}

export const DoctorCard = ({ doctor }: DoctorCardProps) => {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-card hover:shadow-floating transition-all duration-300 transform hover:scale-[1.02]">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Doctor Image & Basic Info */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:w-48">
          <div className="relative">
            <Avatar className="w-24 h-24 mx-auto sm:mx-0 lg:mx-auto">
              <AvatarImage src={doctor.image} alt={doctor.name} />
              <AvatarFallback className="text-lg font-semibold bg-primary text-primary-foreground">
                {doctor.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            {doctor.isAd && (
              <Badge className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-accent text-accent-foreground">
                AD
              </Badge>
            )}
          </div>
          
          <div className="text-center sm:text-left lg:text-center">
            <h3 className="text-xl font-bold text-primary mb-1">{doctor.name}</h3>
            <p className="text-muted-foreground mb-2">{doctor.specialty}</p>
            <p className="text-sm text-muted-foreground">{doctor.experience}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{doctor.location}</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">{doctor.clinicName}</span>
            </div>
            
            <div className="text-lg font-bold text-foreground mb-2">
              ₹{doctor.consultationFee} Consultation fee at clinic
            </div>
            
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1">
                <div className="bg-success text-success-foreground px-2 py-1 rounded text-sm font-bold">
                  👍 {doctor.rating}%
                </div>
              </div>
              
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors underline">
                {doctor.patientStories} Patient Stories
              </button>
            </div>
          </div>

          {/* Availability & Actions */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm font-medium text-success">{doctor.availability}</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button variant="medical" size="lg" className="w-full sm:w-auto">
                Book Clinic Visit
                {doctor.consultationFee === 0 && (
                  <span className="ml-2 text-xs">No Booking Fee</span>
                )}
              </Button>
              
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                <Phone className="h-4 w-4 mr-2" />
                Contact Clinic
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
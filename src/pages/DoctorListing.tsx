import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { FilterSection } from "@/components/FilterSection";
import { DoctorCard } from "@/components/DoctorCard";
import { mockDoctors } from "@/data/mockData";

export const DoctorListing = () => {
  const [searchParams] = useSearchParams();
  const [filteredDoctors, setFilteredDoctors] = useState(mockDoctors);
  const [filters, setFilters] = useState({});
  
  const location = searchParams.get("location") || "Bangalore";
  const specialty = searchParams.get("specialty") || "Dermatologist";

  useEffect(() => {
    // Filter doctors based on search params and filters
    let filtered = mockDoctors.filter(doctor => {
      if (specialty && specialty !== "Dermatologist") {
        return doctor.specialty.toLowerCase().includes(specialty.toLowerCase());
      }
      return true;
    });

    // Apply additional filters
    Object.entries(filters).forEach(([key, value]) => {
      if (key === "experience" && value) {
        const years = parseInt(value as string);
        filtered = filtered.filter(doctor => {
          const docYears = parseInt(doctor.experience);
          return docYears >= years;
        });
      }
      // Add more filter logic as needed
    });

    setFilteredDoctors(filtered);
  }, [specialty, filters]);

  const handleFilterChange = (newFilters: any) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <FilterSection
        totalResults={filteredDoctors.length}
        location={location}
        specialty={specialty}
        onFilterChange={handleFilterChange}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {filteredDoctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
          
          {filteredDoctors.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-muted-foreground mb-2">
                No doctors found
              </h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or filters.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
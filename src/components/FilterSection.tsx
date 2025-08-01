import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChevronDown, Filter, X } from "lucide-react";
import { useState } from "react";

interface FilterSectionProps {
  totalResults: number;
  location: string;
  specialty: string;
  onFilterChange: (filters: any) => void;
}

export const FilterSection = ({ totalResults, location, specialty, onFilterChange }: FilterSectionProps) => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  
  const filters = [
    { 
      key: "gender", 
      label: "Gender", 
      options: ["Male", "Female"] 
    },
    { 
      key: "patientStories", 
      label: "Patient Stories", 
      options: ["100+", "500+", "1000+"] 
    },
    { 
      key: "experience", 
      label: "Experience", 
      options: ["5+ years", "10+ years", "15+ years", "20+ years"] 
    },
    { 
      key: "allFilters", 
      label: "All Filters", 
      options: ["Online Consultation", "Available Today", "Verified", "Popular"] 
    }
  ];

  const sortOptions = [
    "Relevance",
    "Experience",
    "Patient Stories", 
    "Consultation Fee",
    "Distance"
  ];

  const addFilter = (filterKey: string, value: string) => {
    const filterTag = `${filterKey}:${value}`;
    if (!activeFilters.includes(filterTag)) {
      const newFilters = [...activeFilters, filterTag];
      setActiveFilters(newFilters);
      onFilterChange({ [filterKey]: value });
    }
  };

  const removeFilter = (filterToRemove: string) => {
    const newFilters = activeFilters.filter(filter => filter !== filterToRemove);
    setActiveFilters(newFilters);
  };

  return (
    <div className="bg-primary text-primary-foreground py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Results Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">
            {totalResults} {specialty || "Doctors"} available in {location}
          </h2>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-primary-foreground rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
            </div>
            <span className="text-sm">
              Book appointments with minimum wait-time & verified doctor details
            </span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-wrap gap-3 flex-1">
            {filters.map((filter) => (
              <Select key={filter.key} onValueChange={(value) => addFilter(filter.key, value)}>
                <SelectTrigger className="w-auto min-w-[120px] bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  <SelectValue placeholder={filter.label} />
                  <ChevronDown className="h-4 w-4" />
                </SelectTrigger>
                <SelectContent>
                  {filter.options.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ))}
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium whitespace-nowrap">Sort By</span>
            <Select defaultValue="Relevance">
              <SelectTrigger className="w-auto min-w-[120px] bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                <SelectValue />
                <ChevronDown className="h-4 w-4" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-primary-foreground/20">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Active filters:</span>
            <div className="flex flex-wrap gap-2">
              {activeFilters.map((filter) => (
                <Badge
                  key={filter}
                  variant="secondary"
                  className="bg-primary-foreground/10 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/20"
                >
                  {filter.split(':')[1]}
                  <button
                    onClick={() => removeFilter(filter)}
                    className="ml-2 hover:bg-primary-foreground/20 rounded-full p-0.5"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveFilters([])}
                className="text-primary-foreground hover:bg-primary-foreground/10 h-6 px-2 text-xs"
              >
                Clear all
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
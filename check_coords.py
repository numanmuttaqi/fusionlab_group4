import ifcopenshell

# Load the IFC file
ifc_file = ifcopenshell.open("paketposthalle.ifc")

# Get the IfcProject entity
project = ifc_file.by_type("IfcProject")[0]

# Get the IfcSite entity (contains geolocation data)
site = ifc_file.by_type("IfcSite")[0]

# Extract geographic location
latitude = site.RefLatitude if hasattr(site, "RefLatitude") else None
longitude = site.RefLongitude if hasattr(site, "RefLongitude") else None
elevation = site.RefElevation if hasattr(site, "RefElevation") else None

# Convert latitude and longitude to degrees if they are given as DMS (Degrees, Minutes, Seconds)
def dms_to_decimal(dms):
    if dms:
        degrees = dms[0]
        minutes = dms[1] if len(dms) > 1 else 0
        seconds = dms[2] if len(dms) > 2 else 0
        return degrees + minutes / 60 + seconds / 3600
    return None

latitude_decimal = dms_to_decimal(latitude)
longitude_decimal = dms_to_decimal(longitude)

# Output the location
print("Geographic Location:")
print(f"Latitude: {latitude_decimal}°")
print(f"Longitude: {longitude_decimal}°")
print(f"Elevation: {elevation} meters")
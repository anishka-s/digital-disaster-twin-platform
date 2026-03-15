1. The Core Concept of Your Application

Your application is building a Digital Twin of a geographic location.

A Digital Twin means:

A virtual model that represents a real-world environment and allows simulations to predict what may happen under different conditions.

In your case:

Real World → Dehradun terrain and environment
Digital Twin → Map + environmental parameters in your system

So your platform creates a virtual environment where disasters can be simulated.

2. Map Initialization

When the application loads, the first thing it does is:

Display a geographic map

This map represents the real-world terrain of Dehradun.

Technically this is usually done using mapping libraries like:

Leaflet

Mapbox

Google Maps API

The map provides:

latitude

longitude

terrain representation

base layer visualization

So the map acts as the spatial foundation of your simulation.

Every disaster risk calculation later will be mapped onto these geographic coordinates.

3. Environmental Input System

Your interface allows the user to control environmental parameters.

These are the variables affecting disaster risk.

The parameters visible in your system include:

Rainfall

Represents how much precipitation occurs.

Rainfall affects:

flood probability

water accumulation

soil saturation

Higher rainfall → higher flood and landslide risk.

Soil Moisture

Represents the water content in soil.

If soil moisture becomes high:

soil stability decreases

landslide risk increases

drainage becomes poor

So soil moisture works together with rainfall.

Elevation

Elevation represents height of land above sea level.

Low elevation areas:

collect water easily

become flood-prone zones

High elevation areas:

less flood risk

but can have landslides depending on slope.

Slope

Slope represents terrain steepness.

Steeper slopes increase:

landslide probability

soil displacement

erosion risk

So slope is an important variable in terrain-based disaster modeling.

4. Simulation Control System

When the user presses something like:

Run Simulation / Predict Risk

the application starts a calculation phase.

At this point the system takes:

Rainfall + Soil Moisture + Elevation + Slope

These values become the input dataset.

5. Risk Calculation Logic

Your system then calculates disaster risk intensity.

Since your prototype likely does not use a trained AI model yet, the system is most likely using:

A rule-based risk scoring approach

Example conceptually:

Risk Score =
(Rainfall weight × rainfall value)
+
(Soil moisture weight × soil moisture value)
+
(Slope weight × slope value)
-
(Elevation weight × elevation value)

Explanation:

Rainfall increases flood risk
Soil moisture increases instability
Slope increases landslide probability
Elevation reduces flood risk

The final output becomes a risk score.

Example output:

Risk Score = 0.72

Meaning 72% risk level.

6. Spatial Risk Distribution

The system then applies the risk model across geographic points on the map.

The map is divided into grid points or coordinate areas.

Example conceptually:

Location A → Risk 30%
Location B → Risk 70%
Location C → Risk 50%

Each coordinate gets its own risk value.

This process creates spatial risk distribution.

7. Risk Visualization

After calculating risk scores, the system displays them visually.

This is the blue markers / spots you saw on the map.

Each marker represents:

A geographic point with elevated disaster risk

The color or intensity usually indicates:

Low risk → lighter color
High risk → stronger color

This is similar to a heatmap.

8. Disaster Simulation Outcome

At the end of the process, the system produces a visual disaster scenario.

The output answers the question:

“If these environmental conditions occur, which areas will be most vulnerable?”

So the platform helps identify:

high-risk zones

vulnerable terrain

potential disaster hotspots

9. Decision Support Function

Your system is not just visualization.

It acts as a decision support tool.

Authorities could theoretically use it to:

monitor environmental conditions

predict vulnerable zones

plan preventive actions

For example:

High rainfall + steep slope → possible landslide zone.

10. Final Output of Your Application

After the simulation completes, your system provides:

A map showing vulnerable regions

Environmental conditions used in simulation

A visual representation of disaster risk

This allows users to understand potential disaster patterns.

Complete Workflow of Your Application
Step 1

Load map of Dehradun.

Step 2

User inputs environmental parameters.

Step 3

System collects these values.

Step 4

Risk calculation model runs.

Step 5

Risk score generated for geographic areas.

Step 6

Risk zones displayed on map.

Step 7

User visually analyzes disaster vulnerability.

One Sentence Summary

Your application is a Digital Disaster Twin platform that simulates disaster risk using environmental variables and visualizes vulnerable zones on a geographic map.
# Writes content/films.json: for each product, the stages of its film.
# A stage is (title, caption, source clip, start second, crop, extra)
#   clip  mx123 = Mixkit, px123 = Pexels
#   crop  0..1, where a portrait clip is cut to 16:9 (0 top, 1 bottom)
#   extra "shown" = what the footage really shows, when it is not the product itself
#         "need"  = the shot that still has to be filmed (not shown to visitors)
import json
def s(t, n, clip, ss, y=0.5, shown=None, need=None):
    d = {'t': t, 'n': n, 'clip': clip, 'ss': ss, 'y': y}
    if shown: d['shown'] = shown
    if need: d['need'] = need
    return d

F = {
'thepods': [
  s('Laundry day begins', 'ThePods is a pre-measured laundry pod: one for a wash, nothing to pour.', 'mx48846', 1, shown='Laundry being brought to the machine.', need='A hand lifting a pod out of its pack'),
  s('Open the door, pod first', 'The pod goes into the empty drum, before any clothes.', 'px5592719', 8, shown='An open front-load washer and its drum.', need='A hand placing a pod in the empty drum'),
  s('Load the clothes on top', 'The laundry goes in over the pod.', 'mx47111', 5),
  s('Water fills the drum', 'The cycle starts and water reaches the fabric.', 'mx20241', 2),
  s('The film dissolves', 'The water-soluble layer opens and the detergent disperses into the water.', 'px7684959', 3, shown='A liquid dispersing in water, not a pod.', need='Macro shot of a pod film dissolving'),
  s('Washing', 'The drum turns; clothes tumble through the solution and everyday stains are loosened.', 'px15432350', 3),
  s('Fresh laundry', 'Take the washing out and follow the care label.', 'px5892550', 2),
],
'fabwash': [
  s('Soiled fabric', 'Particulate dirt, oily deposits and organic marks sit in the fibres.', 'px6843727', 1, 0.62, shown='Laundry being handled in a basin.', need='Close-up of a visible stain on fabric'),
  s('Measure the detergent', 'Pour the dose into the cap.', 'px4192670', 2),
  s('Add it to the machine', 'The detergent goes into the dispenser drawer.', 'px36017453', 1.5),
  s('The fabric starts to move', 'Water and detergent reach the load as the drum turns.', 'px4119968', 1, need='Water entering this machine, close up'),
  s('Working through the fibres', 'Surfactants and, where present, enzymes act on the soil.', 'px8756640', 3),
  s('Rinse and spin', 'Loosened soil leaves with the water.', 'mx25382', 1),
  s('Washed fabric', 'Follow the care label.', 'px8756630', 12),
],
'vegiwash': [
  s('Fresh vegetables', 'Soil particles and surface residues can stay on after a quick rinse.', 'px38605345', 1, 0.55),
  s('Water over the leaves', 'Start with clean running water.', 'px7204589', 2),
  s('Into the wash', 'Vegetables sit in the diluted solution, which helps water reach the surface.', 'mx15492', 0, shown='Greens in a bowl of water.', need='VegiWash being measured into the water'),
  s('Surface dirt loosens', 'Loosened soil slides away with the water.', 'mx17564', 2),
  s('Rinse thoroughly', 'Always rinse with potable water before use.', 'mx15510', 30),
  s('Ready for the kitchen', 'Washed produce, ready to prepare.', 'px12691866', 6, 0.86),
],
'fruitwash': [
  s('Fruit as it arrives', 'Dust and wax-associated deposits collect during handling and transport.', 'mx24111', 0),
  s('Wetting the skin', 'Surfactants help the solution spread over curved, waxy surfaces.', 'px39123110', 1, 0.6, shown='Apples being washed by hand.', need='FruitWash being added to the water'),
  s('Gentle handling', 'Move the fruit through the water so every side is reached.', 'px6004936', 1),
  s('Deposits loosen', 'Running water carries loosened residue off the surface.', 'mx17734', 3),
  s('Final rinse', 'Rinse thoroughly with potable water.', 'px3958684', 3),
  s('Washed fruit', 'Ready to serve.', 'px4068561', 3),
],
'degaclean': [
  s('A used cooktop', 'Grease, oil films and food residues build up around the burners.', 'px9462943', 1, 0.62, need='Close-up of visible grease on a counter'),
  s('Spray', 'Apply the cleaner to the soiled surface.', 'px9462938', 0, 0.45, need='Macro of spray droplets landing on grease'),
  s('Wipe', 'After the contact time on the label, wipe with a cloth.', 'px9462938', 5, 0.45),
  s('Inside and out', 'The same routine for other compatible kitchen surfaces.', 'px9462944', 2, 0.55),
  s('Rinse the sink', 'Loosened residue is rinsed away.', 'px9462946', 3, 0.55),
],
'dishpure': [
  s('After the meal', 'Grease, dried food and cooking residue.', 'px6247912', 2, 0.62),
  s('Liquid onto the sponge', 'A small amount on a wet sponge.', 'px9462904', 3, 0.1),
  s('Foam forms', 'Working the sponge makes foam that helps lift oily residue.', 'mx46626', 3),
  s('Washing utensils', 'Go over pans, plates and cutlery by hand.', 'mx29385', 14),
  s('Running water', 'Rinse away the foam and what it has lifted.', 'px8627110', 4),
  s('Dried and put away', 'Rinse thoroughly, then dry.', 'px7477424', 7, 0.3),
],
'floorzyme': [
  s('Before mopping', 'Spills and organic residue collect on floors in daily use.', 'px6195180', 0, 0.62, need='Close-up of a visibly dirty floor'),
  s('Dilute and load the mop', 'Prepare the solution as the label says and wet the mop.', 'px41342284', 4, 0.5),
  s('Apply and mop', 'The solution is spread in overlapping passes.', 'px7551110', 1),
  s('Work across the floor', 'Selected enzymes act on susceptible residues as you go.', 'px6195524', 4),
  s('Lift it away', 'Loosened dirt leaves with the mop.', 'px3801162', 1),
  s('Floor after mopping', 'For compatible washable floors.', 'px7640949', 8),
],
'floorpod': [
  s('One pod into water', 'Drop one pod into the specified quantity of water.', 'px3922878', 0, shown='A tablet going into a glass of water.', need='A FloorPod dropped into a bucket'),
  s('It opens and disperses', 'The water-soluble layer dissolves and the ingredients spread.', 'px13662091', 1, shown='A substance dispersing in water.', need='FloorPod dissolving, close up'),
  s('Solution ready', 'No measuring: the bucket is ready for the floor.', 'px6195519', 5, 0.84),
  s('Mop the floor', 'Spread the solution and work it with the mop.', 'px9462889', 2, 0.68),
  s('After mopping', 'For routine floor cleaning.', 'px8354418', 1),
],
'washguard': [
  s('Spray the surface', 'Soap residue, mineral marks and body oils build up around the basin.', 'mx5319', 0),
  s('Spread and leave', 'Work it over the marks and allow the contact time on the label.', 'px9472852', 2, 0.6),
  s('Wipe', 'Loosened deposits come away on the cloth.', 'mx5319', 9),
  s('Rinse and squeegee', 'Clear the surface of liquid.', 'px4238705', 1),
  s('Surface after cleaning', 'For compatible washroom surfaces.', 'px9472849', 6, 0.6),
],
'bowlguard': [
  s('Start at the rim', 'Stains and mineral deposits gather around and under the rim.', 'px4238551', 2, need='Bottle neck applying liquid under the rim'),
  s('Contact time', 'Leave the formulation on the soiled surface as the label says.', 'px9472825', 2, 0.6),
  s('Brush', 'Brushing disperses what has loosened.', 'px4238695', 1),
  s('Flush', 'The flush carries it away.', 'mx20236', 3),
  s('The bowl after flushing', 'Follow the label directions.', 'mx20236', 24),
],
'glasscleaner': [
  s('Glass in daylight', 'Fingerprints, dust and water marks show most against the light.', 'px6197556', 1, need='Close-up of fingerprints on a pane'),
  s('Spray', 'A light spray onto the glass or cloth.', 'px4440686', 0, 0.45),
  s('Microfibre wipe', 'Wipe while the film is still wet.', 'mx21981', 6),
  s('Even passes', 'Overlap each stroke to the edge of the pane.', 'px6196266', 3),
  s('Check the view', 'Designed for a streak-conscious finish.', 'px6196267', 8),
],
'mirrorshine': [
  s('Spray the mirror', 'A light application over smears and fingerprints.', 'px9462882', 0, 0.42),
  s('The mist settles', 'Fine droplets sit on the smooth surface.', 'px9462884', 2, 0.42),
  s('Wipe through the film', 'Marks loosen and come away.', 'px4238760', 3),
  s('Buff evenly', 'Finish with a clean, dry microfibre cloth.', 'px9462885', 0.5, 0.4),
  s('Clear reflection', 'Formulated to minimise visible streaking.', 'px9462885', 6.5, 0.5),
],
'exportguard': [
  s('Produce arrives', 'Surface residues come with cultivation, harvest and handling.', 'px8633309', 2),
  s('Diluted treatment sprayed', 'Applied at the recommended dilution.', 'px32625693', 1),
  s('Turned on the line', 'Movement exposes every side to the liquid.', 'px32953308', 9, 0.65),
  s('Sorting', 'Rinsing and grading follow the validated protocol.', 'px31715277', 3, 0.6),
  s('Packed', 'A treatment concept, used under validated conditions.', 'px32610950', 2),
],
'facepure': [
  s('Dispense the cleanser', 'Apply a small amount to damp skin.', 'mx51179', 0),
  s('Lather gently', 'Surfactants lift impurities and excess oil.', 'px3762991', 3),
  s('Massage', 'Small circles, avoiding the eyes.', 'mx50408', 5),
  s('Rinse with water', 'Carry the lather away.', 'mx23858', 4),
  s('Refreshed feel', 'Pat dry.', 'mx33201', 8),
],
'biobliss': [
  s('A pump of body wash', 'Into the palm or onto a sponge.', 'px7117543', 3),
  s('Water on', 'Wet the skin first.', 'mx20685', 2),
  s('Lather', 'The surfactant system disperses sweat and oil.', 'mx42914', 3, need='Body wash lathering on skin'),
  s('Rinse', 'Rinse thoroughly; moisturising ingredients support a soft feel.', 'mx50755', 5),
],
'purehands': [
  s('Dispense', 'One pump onto wet hands.', 'mx21768', 4.5),
  s('Lather', 'Cover palms and backs.', 'mx33096', 1),
  s('Between the fingers', 'Keep rubbing long enough to reach every surface.', 'mx5321', 4),
  s('Rinse', 'Rinse with clean water and dry.', 'mx22043', 7),
],
'dermasoft': [
  s('The cream', 'An emollient-based moisturising cream.', 'px8141586', 0),
  s('Texture', 'Take a little from the jar.', 'px6812952', 2, 0.5),
  s('Apply', 'Onto clean, dry skin.', 'px9697681', 2),
  s('Spread', 'Smooth it on until it forms an even layer.', 'px4909979', 2),
  s('Massage in', 'Emollients help reduce moisture loss.', 'px29573175', 2),
],
'elite-1': [
  s('The bottle', 'Eau de parfum, composed in layers.', 'px8447664', 0),
  s('The atomiser', 'A fine-spray head.', 'px7034150', 0),
  s('The mist', 'Spray from a short distance.', 'px33233537', 2),
  s('Pulse points', 'Apply to wrists and neck.', 'px4154241', 1),
  s('The signature', 'Notes unfold as they evaporate at different rates.', 'mx20766', 1),
],
'elite-3': [
  s('The flacon', 'A second signature, with its own character.', 'px38465228', 1, 0.75),
  s('Detail', 'Light on glass and cap.', 'px38502397', 4, 0.72),
  s('In the hand', 'Compact and easy to carry.', 'px6802240', 3),
  s('To the wrist', 'A short spray onto the pulse point.', 'px8447665', 3, 0.42),
  s('Into the air', 'Lighter notes lift first.', 'px5084552', 2),
],
}
json.dump(F, open('content/films.json', 'w'), indent=1)
print(len(F), 'films', sum(map(len, F.values())), 'stages')

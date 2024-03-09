


// IMPORTING SINGLE-EXP COMPONENT
import Skills from "./skills";
import TeamMembers from "../About Us/TeamMembers";
function AllSkills() {
	let percentage = [100, 100, 100, 100, 100];
	let [skill1, skill2, skill3, skill4,skill5] = percentage;

	return (
		<div id="Experience" className="ExpContainer bg-white">
			<div className="container">
				<div class="section-title">
					{/* <h2>
						<b>Experience</b>
					</h2> */}
				</div>
				<div className="row flex justify-center">
					<Skills
						Title="Mechanical Engineering"
					
						Percentage={skill1}
						GradientC_1="#000000"
						GradientC_2="#000000"
						TextColor="#ffffff"
					/>
					<Skills
						Title="Chemical Engineering"
						
						Percentage={skill2}
						GradientC_1="#000000"
						GradientC_2="#000000"
						TextColor="#ffffff"
					/>
					<Skills
						Title="Electrical Engineering"
					
						Percentage={skill3}
						GradientC_1="#000000"
						GradientC_2="#000000"
						TextColor="#ffffff"
					/>
					<Skills
						Title="Graphic Design"
						
						Percentage={skill4}
						GradientC_1="#000000"
						GradientC_2="#000000"
						TextColor="#ffffff"
					/>
					<Skills
						Title="Web Development"
						
						Percentage={skill5}
						GradientC_1="#000000"
						GradientC_2="#000000"
						TextColor="#ffffff"
					/>
				</div>
			</div>
		</div>
	);
}

export default AllSkills;

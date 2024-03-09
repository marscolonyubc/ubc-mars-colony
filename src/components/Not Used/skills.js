import React from "react";
import { CircleProgress } from "react-gradient-progress";
import Tilt from "react-tilt";
import Flip from "react-reveal/Flip";
const Skills = ({
	Title,
	Img,
	Percentage,
	GradientC_1,
	GradientC_2,
	TextColor,
}) => {
	return (
		<div class="col-lg-3 col-md-4 col-sm-6">
			<Flip left>
				<div
					style={{
						background: "#A83939",  
                        marginTop: "12px" , marginBottom: "12px",
                        padding: "4px" , paddingTop:"12px", paddingBottom:"12px"
					}}
					className="singleExperience text-center"
				>
					<Tilt className="Tilt" options={{ max: 25, scale: 1.03 }}>
						<div className="innerSingleExp">
							{/* <h3 style={{height: "50px", color: TextColor}}>
								{Title}&nbsp;
								
							</h3> */}

							<h3 style={{height: "50px"}}>		
								<select  class="form-select" aria-label="Disabled select example" >
									<option selected >{Title}</option>
									<option value="1">One</option>
									<option value="2">Two</option>
									<option value="3">Three</option>
								</select>
							</h3>
							<CircleProgress
								percentage={Percentage}
								strokeWidth={12}
								secondaryColor="#ffffff"
								primaryColor={["#ffffff", "#ffffff"]}
								width={175}
								fontColor={TextColor}
								fontSize="2.7rem"
								fill="#A83939"
							/>
						</div>
					</Tilt>
				</div>
			</Flip>
		</div>
	);
};

export default Skills;
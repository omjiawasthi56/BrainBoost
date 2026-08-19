import "./../InterviewCss/ProgressBar.css";

export default function ProgressBar({

    current,

    total

}) {

    const progress = (current / total) * 100;

    return (

        <div className="progress-wrapper">

            <div className="progress-info">

                <span>

                    Interview Progress

                </span>

                <span>

                    {Math.round(progress)}%

                </span>

            </div>

            <div className="progress-track">

                <div

                    className="progress-fill"

                    style={{

                        width: `${progress}%`

                    }}

                />

            </div>

        </div>

    );

}
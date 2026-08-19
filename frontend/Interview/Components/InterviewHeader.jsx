import "./../InterviewCss/InterviewHeader.css";

export default function InterviewHeader({

    role,

    current,

    total

}) {

    return (

        <div className="interview-header">

            <div className="header-left">

                <div className="ai-avatar">

                    🤖

                </div>

                <div>

                    <h2>

                        BrainBoost AI Interview

                    </h2>

                    <p>

                        {role}

                    </p>

                </div>

            </div>

            <div className="header-right">

                <span>

                    Question

                </span>

                <h3>

                    {current}

                    <small>

                        /

                        {total}

                    </small>

                </h3>

            </div>

        </div>

    );

}
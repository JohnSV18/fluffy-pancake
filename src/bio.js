const Bio = () => {
    return(
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via purple-900 to slate-900">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 text-center">
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  John Marcos Saguay
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                I’m a backend developer who believes great code should quietly power great experiences. I love turning complex challenges into elegant, reliable solutions—whether that means crafting robust APIs, fine-tuning databases, or building automation that saves time and headaches. For me, coding isn’t just about syntax—it’s about solving real problems and making things work better for people.
              </p>
        </div>
    );
};
export default Bio;
